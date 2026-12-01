import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4000;
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'Bithoor Hospital & Lab API' }));
app.get('/api/summary', (_req, res) => res.json({ patients: 0, appointments: 0, pendingReports: 0, revenue: 0 }));
app.post('/api/patients', (req, res) => {
  const { name, phone, gender, dateOfBirth } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone are required' });
  res.status(201).json({ id: `PAT-${Date.now()}`, name, phone, gender, dateOfBirth });
});
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
