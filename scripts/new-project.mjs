// Asks a few questions and writes content/projects/<slug>.md; run with `npm run new:project`
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";

const TYPES = ["Mobile app", "Web app", "E-commerce", "Website", "Open source", "Design"];
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = async (q, fallback = "") => (await rl.question(fallback ? `${q} (${fallback}): ` : `${q}: `)).trim() || fallback;

const title = await ask("1. Project name");
if (!title) { console.error("A name is required."); process.exit(1); }
const slug = await ask("   URL slug", title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
const file = path.join("content/projects", `${slug}.md`);
if (fs.existsSync(file)) { console.error(`${file} already exists.`); process.exit(1); }
const tagline = await ask("2. One-line tagline (optional)");
const year = await ask("3. Year", String(new Date().getFullYear()));
TYPES.forEach((t, i) => console.log(`   ${i + 1}. ${t}`));
const type = TYPES[Number(await ask("4. Type number", "1")) - 1] ?? TYPES[0];
const summary = await ask("5. Summary, one or two sentences");
const tech = (await ask("6. Tech, comma separated (e.g. React Native, Node.js)")).split(",").map((s) => s.trim()).filter(Boolean);
const live = await ask("   Live site URL (optional)");
const ios = await ask("   App Store URL (optional)");
rl.close();

const q = (s) => JSON.stringify(s);
const lines = ["---", `title: ${q(title)}`];
if (tagline) lines.push(`tagline: ${q(tagline)}`);
lines.push(`year: ${Number(year)}`, `type: ${q(type)}`, `summary: ${q(summary)}`, "tech:", ...tech.map((t) => `  - ${q(t)}`));
lines.push(`# image: "/img/${slug}.png"   # add a screenshot to public/img and uncomment`);
if (live || ios) lines.push("links:", ...(live ? [`  live: ${q(live)}`] : []), ...(ios ? [`  ios: ${q(ios)}`] : []));
lines.push("---", "", "Write the longer story here: the problem, what you built, and the result.", "");
fs.writeFileSync(file, lines.join("\n"));
console.log(`\nCreated ${file}. Run npm run dev to see it at /projects/${slug}.`);
