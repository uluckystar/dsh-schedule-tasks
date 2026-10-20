import { randomUUID } from 'node:crypto';
import { mkdirSync, renameSync, unlinkSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
/** Keep the temporary file on the destination filesystem; propagate write failures. */
export function writeJsonAtomically(path, value) {
    const directory = dirname(path);
    mkdirSync(directory, { recursive: true });
    const temp = join(directory, `.${basename(path)}.${randomUUID()}.tmp`);
    try {
        writeFileSync(temp, JSON.stringify(value, null, 2), { encoding: 'utf8', mode: 0o600 });
        renameSync(temp, path);
    }
    finally {
        if (existsSync(temp))
            unlinkSync(temp);
    }
}
