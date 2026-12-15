// Asks a few questions and writes content/blog/<slug>.md dated today; run with `npm run new:post`
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = async (q, fallback = "") => (await rl.question(fallback ? `${q} (${fallback}): ` : `${q}: `)).trim() || fallback;

const title = await ask("1. Post title");
if (!title) { console.error("A title is required."); process.exit(1); }
const slug = await ask("   URL slug", title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
const file = path.join("content/blog", `${slug}.md`);
if (fs.existsSync(file)) { console.error(`${file} already exists.`); process.exit(1); }
const description = await ask("2. Description, one sentence for search results and the post list");
const tags = (await ask("3. Tags, comma separated (e.g. Node.js, AWS)")).split(",").map((s) => s.trim()).filter(Boolean);
rl.close();
if (description.length < 20) { console.error("The description needs at least 20 characters."); process.exit(1); }
if (!tags.length) { console.error("Add at least one tag."); process.exit(1); }

const q = (s) => JSON.stringify(s);
const today = new Date().toLocaleDateString("en-CA");
const lines = [
  "---",
  `title: ${q(title)}`,
  `description: ${q(description)}`,
  `date: ${today}`,
  `tags: [${tags.map(q).join(", ")}]`,
  `# image: "/img/writings/${slug}/01-header.jpg"   # optional social image in public/, uncomment to use`,
  `# mediumUrl: "https://medium.com/..."   # optional, if the post also runs on Medium`,
  "---",
  "",
  "Start writing here. Use ## for sections; the title above is the page heading.",
  "",
];
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, lines.join("\n"));
console.log(`\nCreated ${file}. Run npm run dev to see it at /blog/${slug}.`);
