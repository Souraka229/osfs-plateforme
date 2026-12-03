import fs from "node:fs";
import path from "node:path";

// Retourne /photos/<nom>.jpg si l'image a été déposée dans public/photos, sinon null.
export function photo(name: string): string | null {
  return fs.existsSync(path.join(process.cwd(), "public", "photos", `${name}.jpg`))
    ? `/photos/${name}.jpg`
    : null;
}
