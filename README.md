# Fake News Detection Full Stack Project

This repository contains a full stack fake news detection application.

## Project structure

- `backend/` - Express API for text classification, using a simple Naive Bayes model.
- `frontend/` - React + Vite front-end to submit news text and show predictions.

## Setup

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   npm start
   ```
2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## Usage

- Open the frontend URL shown by Vite (usually `http://localhost:5173`).
- Paste or type a news headline or article text.
- Click `Analyze` to see whether the model predicts `Real` or `Fake`.

## Notes

The backend uses a small sample dataset and a Naive Bayes classifier for demonstration. It is meant as a starter project for fake news detection.
