// Next's static export on Windows writes prefetch files as nested folders (__next.a/b.txt), but the
// browser asks for dotted names (__next.a.b.txt). This renames them. On Linux there is nothing to do.
import { readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) flatten(full, full);
    else if (entry.name !== "_next") walk(full);
  }
}

function flatten(dir, prefix) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) flatten(full, `${prefix}.${entry.name}`);
    else renameSync(full, `${prefix}.${entry.name}`);
  }
  rmSync(dir, { recursive: true });
}

walk("out");
