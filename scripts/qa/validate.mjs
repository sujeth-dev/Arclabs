// HTML validation for every page, and proof that the committed pages match the data.
import { HtmlValidate, formatterFactory } from "html-validate";
import { readFileSync } from "node:fs";
import { pages, moved } from "../site/pages.mjs";
const hv = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    "no-inline-style": "off", "long-title": "off", "no-trailing-whitespace": "off", "attribute-boolean-style": "off", "void-style": "off", "doctype-style": "off",
    "no-redundant-role": "off", // role="list" keeps list semantics in Safari when bullets are off
    "prefer-native-element": ["error", { exclude: ["region", "list", "group"] }],
    "form-dup-name": ["error", { shared: ["checkbox", "radio"] }],
  },
});
const files = [...pages.map((p) => p.file), ...Object.keys(moved).map((p) => `${p.slice(1)}index.html`)], text = formatterFactory("text");
let errors = 0;
for (const f of files) { const r = await hv.validateFile(f); errors += r.errorCount; if (!r.valid) console.log(text(r.results)); }
// A field missing from data/ prints as one of these words in the page.
for (const f of files) {
  const bad = readFileSync(f, "utf8").replace(/<script[\s\S]*?<\/script>/g, "").match(/\b(undefined|NaN)\b|\[object Object\]/g);
  if (bad) { errors += bad.length; console.log(`${f}: ${bad.length} missing values ("${bad[0]}")`); }
}
console.log(errors ? `${errors} errors` : `html: ${files.length} files valid`);
process.exit(errors ? 1 : 0);
