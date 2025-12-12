import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Ganti port sesuai backend kamu jika berbeda
const API_URL = 'http://localhost:8080/api';

function App() {
  const [productName, setProductName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoadingReviews(true);
    try {
      const response = await axios.get(`${API_URL}/reviews`);
      setReviews(response.data.data);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoadingReviews(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/analyze-review`, {
        product_name: productName,
        review_text: reviewText
      });

      setResult(response.data.data);
      setProductName('');
      setReviewText('');
      fetchReviews(); 
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentiment) => {
    const colors = {
      positive: 'sentiment-positive',
      negative: 'sentiment-negative',
      neutral: 'sentiment-neutral'
    };
    return colors[sentiment] || 'sentiment-neutral';
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Product Review Analyzer</h1>
        <p>Intelligent Sentiment Analysis & Key Insights</p>
      </div>

      <div className="content">
        <div className="card">
          <h2>New Analysis</h2>
          
          {error && <div className="error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="productName">Product Name</label>
              <input
                type="text"
                id="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. iPhone 15 Pro"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reviewText">Review Content</label>
              <textarea
                id="reviewText"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Paste the product review here..."
                required
              />
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Processing...' : 'Analyze Review'}
            </button>
          </form>

          {result && (
            <div className="result">
              <h3>Analysis Result</h3>
              
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '0.9rem', color: '#5D4037', marginBottom: '5px' }}>SENTIMENT</div>
                <span className={`sentiment-badge ${getSentimentColor(result.sentiment)}`}>
                  {result.sentiment}
                </span>
                <div style={{ marginTop: '5px', fontSize: '0.8rem', color: '#8D6E63', fontStyle: 'italic' }}>
                  Confidence Score: {(result.sentiment_score * 100).toFixed(1)}%
                </div>
              </div>

              <div className="key-points">
                <h4>Key Insights</h4>
                <div className="key-points-content">{result.key_points}</div>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2>Recent Activity</h2>
          
          {loadingReviews ? (
            <div style={{ textAlign: 'center', color: '#8D6E63', fontStyle: 'italic', padding: '20px' }}>Loading data...</div>
          ) : reviews.length === 0 ? (
            <p style={{ color: '#999', textAlign: 'center', padding: '20px', fontStyle: 'italic' }}>
              No reviews analyzed yet.
            </p>
          ) : (
            <div style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '10px' }}>
              {reviews.slice(0, 5).map((review) => (
                <div key={review.id} style={{ borderBottom: '1px solid #EFEBE9', paddingBottom: '15px', marginBottom: '15px' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '5px', fontFamily: 'Playfair Display, serif' }}>{review.product_name}</h3>
                  <div style={{ fontSize: '0.9rem', color: '#5D4037', marginBottom: '8px', fontStyle: 'italic' }}>
                    "{review.review_text.substring(0, 100)}..."
                  </div>
                  <span className={`sentiment-badge ${getSentimentColor(review.sentiment)}`} style={{ fontSize: '0.7rem' }}>
                    {review.sentiment}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="reviews-list">
        <h2>Analysis History</h2>
        {reviews.map((review) => (
          <div key={review.id} className="review-item">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
              <h3>{review.product_name}</h3>
              <span className={`sentiment-badge ${getSentimentColor(review.sentiment)}`}>
                {review.sentiment}
              </span>
            </div>
            
            <div className="review-text">"{review.review_text}"</div>
            
            <div className="key-points">
              <h4>Key Insights</h4>
              <div className="key-points-content">{review.key_points}</div>
            </div>
            
            <div className="review-date">
              Analyzed on {new Date(review.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;