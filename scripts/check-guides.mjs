import { readFileSync } from "node:fs";
import { join } from "node:path";
import { compare, roles } from "./lab.mjs";

const [parent, ...options] = process.argv.slice(2);
if (!parent)
  throw new Error(
    "Usage: npm run check:guides -- /folder/with/fjell/checkouts [role ...]",
  );
for (const key of options.length ? options : roles) {
  if (!roles.includes(key))
    throw new Error("Choose a package listed in recipes.json");
  compare(key, readFileSync(join(parent, key, "guide", "usage.md"), "utf8"));
  console.log("MATCH", key);
}
