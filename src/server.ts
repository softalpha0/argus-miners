/**
 * One Fastify server that runs every Argus Part 2 miner. Each miner's YAML lives in its own
 * folder under miners/, and miners/catalog.json says which file name Telegraph fetches it as.
 */
import Fastify, { type FastifyInstance } from 'fastify';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AsxPriceMiner, registerAsxPriceMiner } from './miners/asxPrice.js';
import { MARKET_QUOTE_YAMLS, MarketQuotes, registerMarketQuoteMiners } from './miners/marketQuotes.js';
import { PUBLIC_INTEL_YAMLS, PublicIntel, registerPublicIntelMiners } from './miners/publicIntel.js';
import { CHAIN_NET_YAMLS, ChainNet, registerChainNetMiners } from './miners/chainNet.js';
import { CHAIN_DATA_YAMLS, ChainData, registerChainDataMiners } from './miners/chainData.js';
import { WORLD_DATA_YAMLS, WorldData, registerWorldDataMiners } from './miners/worldData.js';
import { PUBLIC_RECORD_YAMLS, PublicRecords, registerPublicRecordMiners } from './miners/publicRecords.js';
import { BUSINESS_DATA_YAMLS, BusinessData, registerBusinessDataMiners } from './miners/businessData.js';
import { EXTRA_DATA_YAMLS, ExtraData, registerExtraDataMiners } from './miners/extraData.js';
import { SEC_DATA_YAMLS, SecData, registerSecDataMiners } from './miners/secData.js';
import { TEXT_DATA_YAMLS, TextData, registerTextDataMiners } from './miners/textData.js';

export type CatalogEntry = {
  id: number;
  slug: string;
  name: string;
  intent: string;
  status: string;
  folder: string;
  file: string;
  path: string;
  example: string;
  yaml_hash: string;
};

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadCatalog(minersDir = path.join(REPO_ROOT, 'miners')): { entries: CatalogEntry[]; yamls: Record<string, string> } {
  const entries = JSON.parse(fs.readFileSync(path.join(minersDir, 'catalog.json'), 'utf8')) as CatalogEntry[];
  const yamls: Record<string, string> = {};
  for (const e of entries) yamls[e.file] = fs.readFileSync(path.join(minersDir, e.folder, 'miner.yaml'), 'utf8');
  return { entries, yamls };
}

export function buildServer(opts: { minersDir?: string; logger?: boolean } = {}): FastifyInstance {
  const app = Fastify({ logger: opts.logger ?? true, trustProxy: true });
  const { entries, yamls } = loadCatalog(opts.minersDir);
  const pick = (names: readonly string[]) => Object.fromEntries(names.filter((n) => yamls[n]).map((n) => [n, yamls[n]!]));
  const logger = app.log as never;

  registerAsxPriceMiner(app, new AsxPriceMiner(), { yaml: yamls['miner-asx-price.yaml'] ?? null, logger });
  registerMarketQuoteMiners(app, new MarketQuotes(), { yamls: pick(MARKET_QUOTE_YAMLS), logger });
  const publicIntel = new PublicIntel();
  registerPublicIntelMiners(app, publicIntel, { yamls: pick(PUBLIC_INTEL_YAMLS), logger });
  registerChainNetMiners(app, new ChainNet(), { yamls: pick(CHAIN_NET_YAMLS), logger });
  registerChainDataMiners(app, new ChainData(), { yamls: pick(CHAIN_DATA_YAMLS), logger });
  registerWorldDataMiners(app, new WorldData(), { yamls: pick(WORLD_DATA_YAMLS), logger });
  registerPublicRecordMiners(app, new PublicRecords(), { yamls: pick(PUBLIC_RECORD_YAMLS), logger });
  registerBusinessDataMiners(app, new BusinessData(), { yamls: pick(BUSINESS_DATA_YAMLS), logger });
  registerExtraDataMiners(app, new ExtraData(), { yamls: pick(EXTRA_DATA_YAMLS), logger });
  registerSecDataMiners(app, new SecData({ cve: (id) => publicIntel.cve(id) }), { yamls: pick(SEC_DATA_YAMLS), logger });
  registerTextDataMiners(app, new TextData(), { yamls: pick(TEXT_DATA_YAMLS), logger });

  app.get('/health', async () => ({ ok: true, miners: entries.length }));
  app.get('/', async () => ({
    name: 'Argus miners',
    miners: entries.map((e) => ({ id: e.id, name: e.name, intent: e.intent, endpoint: e.path, yaml: `/telegraph/${e.file}` })),
  }));
  return app;
}
