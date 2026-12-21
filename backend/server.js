import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/time', (req, res) => {
  const now = new Date();
  res.json({
    iso: now.toISOString(),
    epochMs: now.getTime(),
    day: now.toLocaleDateString('en-US', { weekday: 'long' }),
    date: now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    time: now.toLocaleTimeString('en-US', { hour12: false }),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
});

app.get('/healthz', (req, res) => res.send('ok'));

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
