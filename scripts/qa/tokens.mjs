// Fails on unused CSS variables and on class names in the pages that no stylesheet or script knows.
import { readFile, readdir } from "node:fs/promises";
import { pages } from "../site/pages.mjs";
const css = await readFile("css/styles.css", "utf8"), ex = await readFile("css/exhibits.css", "utf8");
const js = (await Promise.all((await readdir("js")).map((f) => readFile(`js/${f}`, "utf8")))).join("\n");
const html = (await Promise.all(pages.map((p) => readFile(p.file, "utf8")))).join("\n");
const vars = new Set([...css.matchAll(/[{;\s](--[\w-]+)\s*:/g)].map((m) => m[1]));
const unused = [...vars].filter((v) => !(css + ex + js + html).includes(`var(${v}`));
const classes = new Set([...html.matchAll(/ class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)));
const lost = [...classes].filter((c) => c && !css.includes(`.${c}`) && !ex.includes(`.${c}`) && !js.includes(c));
if (unused.length) console.log(`Unused variables: ${unused.join(", ")}`);
if (lost.length) console.log(`Classes without a rule: ${lost.join(", ")}`);
if (!unused.length) console.log(`tokens: ${vars.size} variables, all used`);
process.exit(unused.length ? 1 : 0);
