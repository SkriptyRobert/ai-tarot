const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const DATA_FILE = process.env.DATA_FILE || '/data/reports.json';
const DIST_DIR = path.join(__dirname, '..', 'dist');
const SEED_FILE = path.join(__dirname, 'seed.json');
const API_TOKEN = process.env.API_TOKEN || '';

app.use(express.json({ limit: '256kb' }));

function ensureDataFile() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    const initial = fs.existsSync(SEED_FILE) ? fs.readFileSync(SEED_FILE, 'utf8') : '[]';
    writeAtomic(initial);
  }
}

function writeAtomic(rawJson) {
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, rawJson, 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
}

function readReports() {
  ensureDataFile();
  try {
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReports(reports) {
  ensureDataFile();
  writeAtomic(JSON.stringify(reports, null, 2));
}

app.get('/api/health', (_req, res) => {
  const reports = readReports();
  res.json({ status: 'ok', count: reports.length, dataFile: DATA_FILE });
});

app.get('/api/reports', (_req, res) => {
  res.json(readReports());
});

app.post('/api/reports', (req, res) => {
  if (API_TOKEN) {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : req.headers['x-api-key'];
    if (token !== API_TOKEN) {
      return res.status(401).json({ error: 'Unauthorized: invalid or missing API token' });
    }
  }

  const body = req.body || {};
  if (!body.card_name || !body.funny_reading) {
    return res.status(400).json({ error: 'Missing required fields: card_name and funny_reading' });
  }

  const today = new Date().toISOString().slice(0, 10);
  const date = String(body.date || today);
  const id = String(body.id || date);
  const report = {
    id,
    date,
    mood: String(body.mood || 'CHILL').toUpperCase(),
    card_name: String(body.card_name),
    card_subtitle: String(body.card_subtitle || ''),
    reversed: Boolean(body.reversed),
    funny_reading: String(body.funny_reading),
    prediction: String(body.prediction || ''),
    daily_advice: String(body.daily_advice || ''),
    actions_taken: Array.isArray(body.actions_taken) ? body.actions_taken.map(String) : [],
    server_stats: body.server_stats && typeof body.server_stats === 'object' ? body.server_stats : {},
    incidents: Array.isArray(body.incidents) ? body.incidents : [],
  };

  const reports = readReports().filter((item) => item.id !== report.id);
  reports.unshift(report);
  reports.sort((a, b) => String(b.date || b.id).localeCompare(String(a.date || a.id)));
  saveReports(reports);

  res.status(201).json(report);
});

app.use(express.static(DIST_DIR));

app.get('*', (_req, res) => {
  const indexFile = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }
  res.status(404).send('Frontend build not found. Run npm run build first.');
});

app.listen(PORT, () => {
  ensureDataFile();
  console.log(`K3s Daily Tarot Oracle listening on port ${PORT} (data: ${DATA_FILE})`);
});
