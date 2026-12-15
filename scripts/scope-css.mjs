import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";
import prefixSelector from "postcss-prefix-selector";

const sourcesRoot = "C:\\Users\\14582\\.gemini\\antigravity\\scratch\\thanosquito-sources";
const outDir = path.resolve("styles");
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  {
    name: "home",
    prefix: ".tq-page-home",
    src: path.join(sourcesRoot, "home", "THANOSQUITO-X9-NextJS", "app", "original.css"),
  },
  {
    name: "products",
    prefix: ".tq-page-products",
    src: path.join(sourcesRoot, "products", "app", "app", "globals.css"),
  },
  {
    name: "technology",
    prefix: ".tq-page-technology",
    src: path.join(sourcesRoot, "technology", "THANOSQUITO-Technology-V18.2", "app", "original.css"),
  },
  {
    name: "about",
    prefix: ".tq-page-about",
    src: path.join(sourcesRoot, "about", "THANOSQUITO-AboutUs-V8.3-NextJS", "app", "original.css"),
  },
  {
    name: "distributors",
    prefix: ".tq-page-distributors",
    src: path.join(sourcesRoot, "distributors", "thanosquito-distributors", "app", "globals.css"),
  },
  {
    name: "contact",
    prefix: ".tq-page-contact",
    src: path.join(sourcesRoot, "contact", "THANOSQUITO-Contact-V2.1-Next", "app", "globals.css"),
  },
];

for (const page of pages) {
  let css = fs.readFileSync(page.src, "utf8");
  // Strip duplicate Tailwind directives and @font-face declarations (kept once in app/globals.css)
  css = css
    .replace(/@tailwind\s+(base|components|utilities)\s*;/g, "")
    .replace(/@font-face\s*\{[^}]*\}/g, "");

  const result = await postcss([
    prefixSelector({
      prefix: page.prefix,
      transform(prefix, selector, prefixedSelector) {
        if (
          selector === ":root" ||
          selector === "html" ||
          selector === "body" ||
          selector === "*" ||
          selector === "*::before" ||
          selector === "*::after"
        ) {
          if (selector === "*" || selector === "*::before" || selector === "*::after") {
            return `${prefix} ${selector}`;
          }
          return prefix;
        }

        // Preserve html.* modifiers (e.g. html.js .dist-reveal) as ancestor of page wrapper
        const htmlModMatch = selector.match(/^(html[.#\[:][^\s]*)(?:\s+(.*))?$/);
        if (htmlModMatch) {
          const [, htmlMod, rest] = htmlModMatch;
          return rest ? `${htmlMod} ${prefix} ${rest}` : `${htmlMod} ${prefix}`;
        }

        // Preserve body.* modifiers (e.g. body.menu-open .mobile-drawer) as ancestor of page wrapper
        const bodyModMatch = selector.match(/^(body[.#\[:][^\s]*)(?:\s+(.*))?$/);
        if (bodyModMatch) {
          const [, bodyMod, rest] = bodyModMatch;
          return rest ? `${bodyMod} ${prefix} ${rest}` : bodyMod;
        }

        if (/^(html|body|:root)\s+/.test(selector)) {
          return selector.replace(/^(html|body|:root)\s+/, `${prefix} `);
        }

        return prefixedSelector;
      },
    }),
  ]).process(css, { from: page.src });

  const dest = path.join(outDir, `${page.name}.css`);
  fs.writeFileSync(dest, result.css, "utf8");
  console.log(`Scoped ${page.name} -> ${dest} (${result.css.length} chars)`);
}
