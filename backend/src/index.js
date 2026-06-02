const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { classifyNews, sampleData } = require('./classifier');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

app.get('/api/sample', (req, res) => {
  res.json({ sampleData });
});

app.post('/api/predict', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'text is required in the request body' });
  }

  const result = classifyNews(text);
  res.json({ text, label: result.label, confidence: result.confidence });
});

app.listen(port, () => {
  console.log(`Fake News Detection API listening on http://localhost:${port}`);
});
