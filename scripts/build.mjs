import { copyFileSync, cpSync, mkdirSync, rmSync } from "node:fs";
// Package only the files needed by the static site.
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/styles", { recursive: true });
copyFileSync("index.html", "dist/index.html");
copyFileSync("styles/site.css", "dist/styles/site.css");
cpSync("images", "dist/images", { recursive: true });
console.log("Static website built in dist/");
