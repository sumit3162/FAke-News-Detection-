# Backend - Fake News Detection API

This backend uses Express and a simple Naive Bayes classifier to label text as `real` or `fake`.

## Install

```bash
cd backend
npm install
```

## Run

```bash
npm start
```

## API endpoints

- `POST /api/predict`
  - Request body: `{ "text": "your news content" }`
  - Response: `{ "text", "label", "confidence" }`

- `GET /api/sample`
  - Returns sample labeled examples used for training.
