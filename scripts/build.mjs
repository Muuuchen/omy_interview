import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const dist = path.join(projectRoot, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(projectRoot, "index.html"), path.join(dist, "index.html"));
await cp(path.join(projectRoot, "src"), path.join(dist, "src"), { recursive: true });
await cp(path.join(projectRoot, "README.md"), path.join(dist, "README.md"));

console.log(`Built static site at ${dist}`);
