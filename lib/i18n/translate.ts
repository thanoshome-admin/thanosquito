import React, { type ReactNode } from "react";
import { localizePath, type LangCode } from "./config";
import { SITE_TRANSLATIONS } from "./translations";

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&middot;/g, "·")
    .replace(/&times;/g, "×")
    .replace(/&minus;/g, "−")
    .replace(/&deg;/g, "°")
    .replace(/&sup2;/g, "²")
    .replace(/&nbsp;/g, " ");
}

export function normalizeKey(text: string): string {
  return decodeHtmlEntities(text).replace(/\s+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function t(text: string, lang: LangCode): string {
  if (!text || lang === "en") return text;
  const dict = SITE_TRANSLATIONS[lang];
  if (!dict) return text;
  const exact = dict[text];
  if (exact !== undefined) return exact;
  const key = normalizeKey(text);
  const found =
    dict[key] ??
    dict[key.replace(/'/g, "’")] ??
    dict[key.replace(/’/g, "'")];
  if (found !== undefined) {
    const leading = /^\s+/.exec(text)?.[0] ?? "";
    const trailing = /\s+$/.exec(text)?.[0] ?? "";
    return `${leading}${found}${trailing}`;
  }
  return text;
}

/**
 * Safely translates HTML template strings (used by Products HtmlContent components)
 * without altering class names, src, data-src, tags, or CSS rules.
 * Also rewrites internal root-relative href="/..." links to include /{lang}/ prefix.
 */
export function translateHtml(html: string, lang: LangCode): string {
  let out = html;

  // Rewrite internal href="/..." links for non-default languages
  if (lang !== "en") {
    out = out.replace(/href="(\/[^"]*)"/g, (_match, rawHref: string) => {
      return `href="${localizePath(rawHref, lang)}"`;
    });

    // Translate safe text attributes
    out = out.replace(
      /\b(aria-label|placeholder|data-name|title)="([^"]*)"/g,
      (_match, attr: string, val: string) => {
        const translated = t(val, lang);
        return `${attr}="${escapeHtml(translated)}"`;
      }
    );

    // Translate text nodes between > and < (skip script/style blocks if any)
    out = out.replace(/>([^<]+)</g, (full, text: string) => {
      if (!/[A-Za-z]/.test(text)) return full;
      const decoded = decodeHtmlEntities(text);
      const translated = t(decoded, lang);
      if (translated === decoded) return full;
      return `>${escapeHtml(translated)}<`;
    });
  }

  return out;
}

/**
 * Recursively translates string text nodes, selected text attributes, and
 * internal href="/..." links in a React node tree (SSR & CSR safe).
 */
export function localizeReactNode(node: ReactNode, lang: LangCode): ReactNode {
  if (lang === "en") return node;
  if (node == null || typeof node === "boolean" || typeof node === "number") {
    return node;
  }
  if (typeof node === "string") {
    return t(node, lang);
  }
  if (Array.isArray(node)) {
    return node.map((child, idx) => {
      const mapped = localizeReactNode(child, lang);
      if (React.isValidElement(mapped) && mapped.key == null) {
        return React.cloneElement(mapped, { key: idx });
      }
      return mapped;
    });
  }
  if (!React.isValidElement(node)) return node;

  const props = node.props as Record<string, unknown>;
  const patch: Record<string, unknown> = {};
  let changed = false;

  // Avoid touching <script>, <style>, or <svg> internals except text/tspan/aria-label
  const tag = typeof node.type === "string" ? node.type : "";
  if (tag === "script" || tag === "style") return node;

  if (typeof props.href === "string" && (tag === "a" || node.type !== "image")) {
    const nextHref = localizePath(props.href, lang);
    if (nextHref !== props.href) {
      patch.href = nextHref;
      changed = true;
    }
  }
  if (typeof props["aria-label"] === "string") {
    const nextAria = t(props["aria-label"], lang);
    if (nextAria !== props["aria-label"]) {
      patch["aria-label"] = nextAria;
      changed = true;
    }
  }
  if (typeof props.placeholder === "string") {
    const nextPh = t(props.placeholder, lang);
    if (nextPh !== props.placeholder) {
      patch.placeholder = nextPh;
      changed = true;
    }
  }
  if (props.children !== undefined) {
    const nextChildren = localizeReactNode(props.children as ReactNode, lang);
    if (nextChildren !== props.children) {
      patch.children = nextChildren;
      changed = true;
    }
  }

  return changed ? React.cloneElement(node, patch) : node;
}
