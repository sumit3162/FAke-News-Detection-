const natural = require('natural');
const fs = require('fs');
const path = require('path');

const trainingData = [
  { text: 'Breaking news: government announces new education funding', label: 'real' },
  { text: 'Health officials confirm vaccine rollout is expanding nationwide', label: 'real' },
  { text: 'Study shows a balanced diet improves long-term memory', label: 'real' },
  { text: 'Celebrity endorses miracle weight loss secret everyone should try', label: 'fake' },
  { text: 'Exclusive: aliens landed at the White House last night', label: 'fake' },
  { text: 'This one weird trick will make you rich in 24 hours', label: 'fake' },
  { text: 'Government reports economic growth ahead of schedule', label: 'real' },
  { text: 'Local school receives award for science program excellence', label: 'real' },
  { text: 'Doctors hate him after he discovered this ancient remedy', label: 'fake' },
  { text: 'World leaders sign agreement to protect marine wildlife', label: 'real' },
  { text: 'Secret ingredient in this homemade smoothie burns fat fast', label: 'fake' },
  { text: 'Research reveals new technology can reduce energy bills', label: 'real' }
];

const sampleData = trainingData;

const classifier = new natural.BayesClassifier();

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function train() {
  trainingData.forEach(({ text, label }) => {
    classifier.addDocument(normalizeText(text), label);
  });
  classifier.train();
}

function classifyNews(text) {
  const normalized = normalizeText(text);
  const label = classifier.classify(normalized);
  const classifications = classifier.getClassifications(normalized);
  const top = classifications[0] || { value: 0 };
  return {
    label,
    confidence: Number(top.value.toFixed(4)),
    classifications
  };
}

train();

module.exports = { classifyNews, sampleData };
