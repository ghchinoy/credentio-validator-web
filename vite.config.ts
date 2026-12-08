// Copyright 2026 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

function readJson(filePath: string): Record<string, string> {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return {};
  }
}

const wasmPkg = readJson(
  path.resolve(__dirname, 'node_modules/@ghchinoy/credentio-wasm/package.json')
);
const engineMeta = readJson(path.resolve(__dirname, 'engine-metadata.json'));

const contributionsVersion = wasmPkg.version || engineMeta.contributionsVersion || 'unknown';
const credentioCommit = engineMeta.credentioCommit || '';

export default defineConfig({
  assetsInclude: ['**/*.wasm'],
  define: {
    __CONTRIBUTIONS_VERSION__: JSON.stringify(contributionsVersion),
    __CREDENTIO_COMMIT__: JSON.stringify(credentioCommit)
  },
  server: {
    port: 3000
  },
  build: {
    target: 'esnext',
    outDir: 'dist'
  }
});
