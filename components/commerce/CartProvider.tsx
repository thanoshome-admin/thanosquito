"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getDefaultStockMap } from "../../lib/woocommerce";

export type CatalogProduct = {
  slug: string;
  wcProductId: number;
  sku: string;
  category: string;
  name: string;
  finish: string;
  tagline: string;
  swatch: string;
  image: string;
  price: number;
  stockStatus: string;
  stockQuantity: number;
};

export type CartItem = {
  slug: string;
  wcProductId: number;
  sku: string;
  name: string;
  finish: string;
  image: string;
  price: number;
  quantity: number;
};

export type StockInfo = {
  stockStatus: string;
  stockQuantity: number;
  price: number;
};

export type CheckoutPreview = {
  mode: string;
  verified: boolean;
  checkoutUrl?: string;
  simulatedCheckoutUrl?: string;
  lineItems: Array<{
    wcProductId: number;
    sku: string;
    name: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  total: number;
};

type CartContextValue = {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  wcMode: string;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isOrderModalOpen: boolean;
  setIsOrderModalOpen: (open: boolean) => void;
  checkoutPreview: CheckoutPreview | null;
  setCheckoutPreview: (data: CheckoutPreview | null) => void;
  checkoutLoading: boolean;
  checkoutError: string;
  getStock: (product: Pick<CatalogProduct, "wcProductId" | "stockStatus" | "stockQuantity" | "price">) => StockInfo;
  addToCart: (product: CatalogProduct, qty?: number) => void;
  updateQty: (slug: string, nextQty: number, maxStock?: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  startCheckout: (directItems?: CartItem[] | null) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [checkoutPreview, setCheckoutPreview] = useState<CheckoutPreview | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [liveStockMap, setLiveStockMap] = useState<Record<number, StockInfo>>(
    () => getDefaultStockMap() as Record<number, StockInfo>
  );
  const [wcMode, setWcMode] = useState("preview");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tq_wc_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // Ignore storage access errors
    }

    fetch("/api/wc?action=stock")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.stockMap) {
          setLiveStockMap(data.stockMap);
          if (data.mode) setWcMode(data.mode);
        }
      })
      .catch(() => {
        // Keep fallback stock map
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("tq_wc_cart", JSON.stringify(cart));
    } catch {
      // Ignore storage access errors
    }
  }, [cart]);

  function getStock(
    product: Pick<CatalogProduct, "wcProductId" | "stockStatus" | "stockQuantity" | "price">
  ): StockInfo {
    const live = liveStockMap[product.wcProductId];
    if (live) {
      return {
        stockStatus: live.stockStatus,
        stockQuantity: live.stockQuantity,
        price: live.price ?? product.price,
      };
    }
    return {
      stockStatus: product.stockStatus,
      stockQuantity: product.stockQuantity,
      price: product.price,
    };
  }

  function addToCart(product: CatalogProduct, qty = 1) {
    const stock = getStock(product);
    if (stock.stockStatus === "outofstock" || stock.stockQuantity <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.slug === product.slug);
      if (existing) {
        const nextQty = Math.min(stock.stockQuantity, existing.quantity + qty);
        return prev.map((item) =>
          item.slug === product.slug ? { ...item, quantity: nextQty } : item
        );
      }
      const initialQty = Math.min(stock.stockQuantity, Math.max(1, qty));
      return [
        ...prev,
        {
          slug: product.slug,
          wcProductId: product.wcProductId,
          sku: product.sku,
          name: product.name,
          finish: product.finish,
          image: product.image,
          price: stock.price,
          quantity: initialQty,
        },
      ];
    });
    setCheckoutError("");
    setIsCartOpen(true);
  }

  function updateQty(slug: string, nextQty: number, maxStock?: number) {
    if (nextQty <= 0) {
      removeFromCart(slug);
      return;
    }
    const capped = typeof maxStock === "number" ? Math.min(maxStock, nextQty) : nextQty;
    setCart((prev) =>
      prev.map((item) => (item.slug === slug ? { ...item, quantity: capped } : item))
    );
  }

  function removeFromCart(slug: string) {
    setCart((prev) => prev.filter((item) => item.slug !== slug));
  }

  function clearCart() {
    setCart([]);
  }

  async function startCheckout(directItems: CartItem[] | null = null) {
    const itemsToCheckout = directItems && directItems.length > 0 ? directItems : cart;
    if (!itemsToCheckout || itemsToCheckout.length === 0) return;

    setCheckoutLoading(true);
    setCheckoutError("");
    try {
      const res = await fetch("/api/wc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: itemsToCheckout }),
      });
      const data = await res.json();
      if (!res.ok || !data.verified) {
        setCheckoutError(data.error || "Unable to validate WooCommerce stock.");
        return;
      }

      if (data.mode === "live" && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      setIsCartOpen(false);
      setCheckoutPreview(data as CheckoutPreview);
    } catch {
      setCheckoutError("Network error while connecting to WooCommerce API.");
    } finally {
      setCheckoutLoading(false);
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        wcMode,
        isCartOpen,
        setIsCartOpen,
        isOrderModalOpen,
        setIsOrderModalOpen,
        checkoutPreview,
        setCheckoutPreview,
        checkoutLoading,
        checkoutError,
        getStock,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        startCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
