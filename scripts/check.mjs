import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const requiredFiles = [
  "src/index.html",
  "src/styles.css",
  "src/script.js",
  "public/business-eye.jpg",
  "netlify.toml",
];

for (const file of requiredFiles) {
  await access(resolve(file));
}

const html = await readFile(resolve("src/index.html"), "utf8");
const script = await readFile(resolve("src/script.js"), "utf8");
const netlifyConfig = await readFile(resolve("netlify.toml"), "utf8");

const assertions = [
  [html.includes("<!doctype html>"), "HTML doctype is missing."],
  [html.includes('lang="en"'), "The document language is missing."],
  [html.includes("Business Eyes"), "The site title is missing."],
  [html.includes("September 7 2026"), "The launch date is missing."],
  [html.includes("https://www.linkedin.com/in/alizahrawi"), "The LinkedIn URL is incorrect."],
  [html.includes('rel="noopener noreferrer"'), "The external link is not isolated."],
  [!html.includes("http://"), "An insecure HTTP URL was found."],
  [script.includes("requestAnimationFrame"), "The eye animation loop is missing."],
  [netlifyConfig.includes('publish = "dist"'), "The Netlify publish directory is incorrect."],
  [netlifyConfig.includes("Content-Security-Policy"), "Netlify security headers are missing."],
];

const failures = assertions.filter(([condition]) => !condition);

if (failures.length) {
  failures.forEach(([, message]) => console.error(message));
  process.exit(1);
}

console.log("All project checks passed.");
