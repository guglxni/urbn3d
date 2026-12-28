/* The files in public/data keep their names. Their version goes behind the name, so browsers may keep them for good (see src/core/data.js) */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DATA = 'public/data';

export const shortHash = (parts) => {
  const hash = createHash('sha256');
  for (const part of parts) hash.update(part);
  return hash.digest('hex').slice(0, 8);
};
export const dataFiles = readdirSync(DATA, { recursive: true })
  .map((name) => name.replaceAll('\\', '/'))
  .filter((name) => !/(^|\/)\./.test(name) && statSync(join(DATA, name)).isFile())
  .sort();
export const dataVersion = shortHash(dataFiles.flatMap((name) => [name, readFileSync(join(DATA, name))]));
