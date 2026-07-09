// fallenterprise-api · Express HTTP wrapper around fallenterprise-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'fallenterprise', version: '1.0.0' }));

app.post('/openOnboarding', async (req, res) => {
  try {
    const { openOnboarding } = await import('@ai-native-solutions/fallenterprise-sdk');
    const out = typeof openOnboarding === 'function' ? await openOnboarding(req.body) : { error: 'openOnboarding not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/closeOnboarding', async (req, res) => {
  try {
    const { closeOnboarding } = await import('@ai-native-solutions/fallenterprise-sdk');
    const out = typeof closeOnboarding === 'function' ? await closeOnboarding(req.body) : { error: 'closeOnboarding not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/openHelp', async (req, res) => {
  try {
    const { openHelp } = await import('@ai-native-solutions/fallenterprise-sdk');
    const out = typeof openHelp === 'function' ? await openHelp(req.body) : { error: 'openHelp not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/closeHelp', async (req, res) => {
  try {
    const { closeHelp } = await import('@ai-native-solutions/fallenterprise-sdk');
    const out = typeof closeHelp === 'function' ? await closeHelp(req.body) : { error: 'closeHelp not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderAssess', async (req, res) => {
  try {
    const { renderAssess } = await import('@ai-native-solutions/fallenterprise-sdk');
    const out = typeof renderAssess === 'function' ? await renderAssess(req.body) : { error: 'renderAssess not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/assessBack', async (req, res) => {
  try {
    const { assessBack } = await import('@ai-native-solutions/fallenterprise-sdk');
    const out = typeof assessBack === 'function' ? await assessBack(req.body) : { error: 'assessBack not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('fallenterprise-api listening on :' + PORT));
