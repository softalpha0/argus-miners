import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { buildServer, loadCatalog } from '../src/server.js';

const { entries, yamls } = loadCatalog();

describe('catalog', () => {
  it('lists every miner once, with its YAML in its own folder', () => {
    expect(entries.length).toBeGreaterThan(0);
    expect(new Set(entries.map((e) => e.id)).size).toBe(entries.length);
    expect(new Set(entries.map((e) => e.folder)).size).toBe(entries.length);
  });

  it('keeps each YAML byte-for-byte as registered', () => {
    for (const e of entries) {
      const h = createHash('sha256').update(yamls[e.file]!).digest('hex');
      expect(h, e.slug).toBe(e.yaml_hash.replace(/^0x/, ''));
    }
  });
});

describe('server', () => {
  const app = buildServer({ logger: false });

  it('serves every YAML where Telegraph fetches it', async () => {
    for (const e of entries) {
      const r = await app.inject({ method: 'GET', url: `/telegraph/${e.file}` });
      expect(r.statusCode, e.file).toBe(200);
      expect(r.headers['content-type']).toContain('text/yaml');
      expect(r.body).toBe(yamls[e.file]);
    }
  });

  it('has a route for every miner endpoint', async () => {
    await app.ready();
    for (const e of entries) expect(app.hasRoute({ method: 'GET', url: e.path }), e.path).toBe(true);
  });

  it('lists the miners on /', async () => {
    const r = await app.inject({ method: 'GET', url: '/' });
    expect(r.json().miners).toHaveLength(entries.length);
  });
});
