#!/usr/bin/env node
// Checks that every skill folder has a SKILL.md whose frontmatter names the
// folder and carries a description, and that the plugin manifests agree on
// the version. Run from anywhere: `node scripts/validate.mjs`.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, "skills");
const errors = [];

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (field) fields[field[1]] = field[2].trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

const skills = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const name of skills) {
  const file = join(skillsDir, name, "SKILL.md");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
    errors.push(`skills/${name}: folder name must be lowercase kebab-case`);
  }
  if (!existsSync(file)) {
    errors.push(`skills/${name}: missing SKILL.md`);
    continue;
  }
  const fields = frontmatter(readFileSync(file, "utf8"));
  if (!fields) {
    errors.push(`skills/${name}/SKILL.md: missing frontmatter`);
    continue;
  }
  if (fields.name !== name) {
    errors.push(`skills/${name}/SKILL.md: name is "${fields.name}", expected "${name}"`);
  }
  if (!fields.description) {
    errors.push(`skills/${name}/SKILL.md: missing description`);
  }
}

const versions = [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"].map((path) => {
  return [path, JSON.parse(readFileSync(join(root, path), "utf8")).version];
});
if (new Set(versions.map(([, version]) => version)).size > 1) {
  errors.push(`version mismatch: ${versions.map(([path, version]) => `${path}=${version}`).join(", ")}`);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${skills.length} skills (${skills.join(", ")})`);
