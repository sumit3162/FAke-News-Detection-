import { useState } from 'react';
import { predictNews } from './api';

function App() {
  const [text, setText] = useState('Enter a news headline or short article here.');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await predictNews(text);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>Fake News Detector</h1>
        <p>Submit text and get a real vs fake prediction from the backend model.</p>
      </header>

      <main>
        <form onSubmit={handleSubmit}>
          <label htmlFor="news-input">News text</label>
          <textarea
            id="news-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows="7"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>

        {error && <div className="alert error">{error}</div>}
        {result && (
          <div className="result-card">
            <h2>Prediction</h2>
            <p>
              <strong>Label:</strong> {result.label}
            </p>
            <p>
              <strong>Confidence:</strong> {(result.confidence * 100).toFixed(1)}%
            </p>
            <div className="example-text">
              <em>Text analyzed:</em>
              <p>{result.text}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
