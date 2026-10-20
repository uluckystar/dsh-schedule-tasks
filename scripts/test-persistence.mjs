import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { writeJsonAtomically } from '../src/persistence.ts';
const root=mkdtempSync(join(tmpdir(),'mydsh-persistence-'));
try {
  const path=join(root,'store.json');
  writeJsonAtomically(path,[{enabled:true}]);
  writeJsonAtomically(path,[{enabled:false}]);
  assert.deepEqual(JSON.parse(readFileSync(path)),[{enabled:false}]);
  assert.equal(statSync(path).mode & 0o777,0o600);
  assert.deepEqual(readdirSync(root),['store.json']);
  assert.throws(()=>writeJsonAtomically(root,[1]));
  assert.deepEqual(readdirSync(root),['store.json']);
  console.log('Schedule persistence: destination-directory atomic writes, permissions and failure propagation passed');
} finally {rmSync(root,{recursive:true,force:true});}
