import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('package.json declares valid dsh.bundle manifest and exports', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'dsh-plugin-kavel-studio');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
  assert.ok(pkg.files.includes('cordis.patch.yml'));
  assert.ok(pkg.files.includes('skills'));
  assert.ok(pkg.files.includes('icon.png'));
});

test('cordis.patch.yml configures Kavel streamable-http MCP server and bundled skills', () => {
  const yml = fs.readFileSync(path.join(root, 'cordis.patch.yml'), 'utf8');
  assert.ok(yml.includes('transport: streamable-http'));
  assert.ok(yml.includes('url: https://www.kavel.ai/api/mcp'));
  assert.ok(yml.includes('KAVEL_API_KEY'));
  assert.ok(yml.includes("resolve('dsh-plugin-kavel-studio/package.json')"));
});

test('exactly 3 bundled skills exist with valid YAML frontmatter', () => {
  const dirs = fs.readdirSync(path.join(root, 'skills')).filter(d => !d.startsWith('.'));
  assert.equal(dirs.length, 3);
  for (const d of dirs) {
    const md = fs.readFileSync(path.join(root, 'skills', d, 'SKILL.md'), 'utf8');
    assert.ok(md.startsWith('---\n'), d + ' missing frontmatter');
    assert.ok(md.includes('name: ' + d), d + ' name mismatch');
    assert.ok(md.includes('description:'), d + ' missing description');
  }
});

test('icon.png is a valid 180x180 PNG raster image', () => {
  const buf = fs.readFileSync(path.join(root, 'icon.png'));
  assert.deepEqual([...buf.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(buf.readUInt32BE(16), 180);
  assert.equal(buf.readUInt32BE(20), 180);
});

test('live Kavel OpenAPI 3.1 contract and llms.txt are reachable', async () => {
  const oa = await fetch('https://www.kavel.ai/api/v1/openapi.json');
  assert.equal(oa.status, 200);
  const spec = await oa.json();
  assert.ok(String(spec.openapi || '').startsWith('3.1'));
  const llms = await fetch('https://www.kavel.ai/llms.txt');
  assert.equal(llms.status, 200);
  const txt = await llms.text();
  assert.ok(txt.includes('https://www.kavel.ai/api/mcp'));
});
