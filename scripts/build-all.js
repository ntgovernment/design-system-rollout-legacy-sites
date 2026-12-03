// Builds every tokens version (dist/dev/ntg/<version>/) in one go.
// Versions build oldest -> newest, so src/css/newntg.tokens.css and
// dist/index.html end up on the latest version.
// TOKENS_VERSIONS=0.0.1,0.0.2 limits the build to those versions.
import { build } from 'vite';
import { tokensVersions } from '../vite.config.js';

const versions = process.env.TOKENS_VERSIONS
  ? process.env.TOKENS_VERSIONS.split(',').map((v) => v.trim()).filter(Boolean)
  : await tokensVersions();

for (const version of versions) {
  console.log(`\n=== building tokens ${version} ===`);
  process.env.TOKENS_VERSION = version;
  await build();
}
console.log(`\nbuilt: ${versions.join(', ')}`);
