import Ajv from "ajv";
import { readFileSync, existsSync } from "node:fs";
import { resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const config = JSON.parse(
  readFileSync(resolve(root, "portfolio.config.json"), "utf8"),
);
const schema = JSON.parse(
  readFileSync(resolve(root, "portfolio.schema.json"), "utf8"),
);
const validate = new Ajv({ allErrors: true, strict: false }).compile(schema);
const errors = [];
if (!validate(config))
  errors.push(
    ...validate.errors.map(
      (error) => `${error.instancePath || "/"} ${error.message}`,
    ),
  );
if (!errors.length) {
  const publicDir = resolve(root, "public");
  const checkAsset = (path, label) => {
    if (!path) return;
    const target = resolve(publicDir, path.slice(1));
    if (
      relative(publicDir, target).startsWith(`..${sep}`) ||
      !existsSync(target)
    )
      errors.push(`${label}: local asset not found: ${path}`);
  };
  checkAsset(config.hero.portrait, "hero.portrait");
  checkAsset(config.profile.cvUrl, "profile.cvUrl");
  const slugs = new Set();
  const ids = new Set();
  for (const project of config.projects) {
    if (slugs.has(project.slug))
      errors.push(`Duplicate project slug: ${project.slug}`);
    if (ids.has(project.id)) errors.push(`Duplicate project id: ${project.id}`);
    slugs.add(project.slug);
    ids.add(project.id);
    if (!project.published) continue;
    checkAsset(project.thumbnail, `${project.slug}.thumbnail`);
    for (const item of [
      ...(project.gallery || []),
      ...(project.architectureDiagrams || []),
    ])
      checkAsset(item.src, `${project.slug} image`);
  }
}
if (errors.length) {
  console.error(
    `Portfolio config needs attention:\n${errors.map((error) => `  - ${error}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(
  `Config valid. ${config.projects.filter((project) => project.published).length} published projects; local assets found.`,
);
