#!/usr/bin/env node
// @ai-native-solutions/fallenterprise-api
// HTTP wrapper (Express) over the FallEnterprise SDK. MIT · AI Native Solutions

import express from 'express';
import fe, {
  TIERS, QUESTIONS, BLUEPRINT, DEPLOYMENT_OPTIONS, FAQ,
  assess, calculateROI, getTier, generateReport
} from '@ai-native-solutions/fallenterprise-sdk';

const app = express();
app.use(express.json({ limit: '256kb' }));

// permissive CORS for public read endpoints
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// health
app.get('/health', (_req, res) => res.json({ ok: true, service: 'fallenterprise-api', version: '1.0.0' }));

// index / self-describing
app.get('/', (_req, res) => res.json({
  service: 'fallenterprise-api',
  version: '1.0.0',
  endpoints: [
    'GET  /health',
    'GET  /tiers',
    'GET  /tiers/:idOrIndex',
    'GET  /blueprint',
    'GET  /deployments',
    'GET  /questions',
    'GET  /faq',
    'POST /assess           { answers: number[6] }',
    'POST /roi              { saas_monthly, headcount, hourly_rate, productivity_pct, investment }',
    'POST /report           { company?, answers, roi_inputs }'
  ]
}));

// static reads
app.get('/tiers',        (_req, res) => res.json(TIERS));
app.get('/blueprint',    (_req, res) => res.json(BLUEPRINT));
app.get('/deployments',  (_req, res) => res.json(DEPLOYMENT_OPTIONS));
app.get('/questions',    (_req, res) => res.json(QUESTIONS));
app.get('/faq',          (_req, res) => res.json(FAQ));

app.get('/tiers/:key', (req, res) => {
  const k = req.params.key;
  const numeric = /^\d+$/.test(k) ? Number(k) : k;
  const t = getTier(numeric);
  if (!t) return res.status(404).json({ error: 'tier_not_found', key: k });
  res.json(t);
});

// actions
app.post('/assess', (req, res) => {
  try { res.json(assess(req.body?.answers)); }
  catch (err) { res.status(400).json({ error: 'assess_failed', message: err.message }); }
});

app.post('/roi', (req, res) => {
  try { res.json(calculateROI(req.body || {})); }
  catch (err) { res.status(400).json({ error: 'roi_failed', message: err.message }); }
});

app.post('/report', (req, res) => {
  try { res.json(generateReport(req.body || {})); }
  catch (err) { res.status(400).json({ error: 'report_failed', message: err.message }); }
});

app.use((_req, res) => res.status(404).json({ error: 'not_found' }));

const PORT = Number(process.env.PORT) || 8787;
app.listen(PORT, () => console.log(`[fallenterprise-api] v1.0.0 listening on :${PORT}`));
