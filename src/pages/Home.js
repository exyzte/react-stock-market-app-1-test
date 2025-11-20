import React, { useState, useEffect } from 'react';
import { useStock } from '../context/StockContext';
import StockCard from '../components/StockCard';
import './Home.css';

const Home = () => {
  const { stocks, setStocks } = useStock();
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStocks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchStocks = async () => {
    try {
      setLoading(true);
      console.log('Fetching stocks data...');
      const response = await fetch('https://s3-ap-southeast-1.amazonaws.com/he-public-data/db12a41f8.json');
      
      if (!response.ok) {
        throw new Error('Failed to fetch stocks data');
      }
      
      const data = await response.json();
      console.log('Stocks data received:', data);
      setStocks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredStocks = Array.isArray(stocks) ? stocks.filter(stock =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Stock Market Dashboard</h1>
        <p>Browse and invest in real-time stocks</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search for stocks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          data-testid="search"
        />
      </div>

      {loading && (
        <div className="loading-message">
          <p>Loading stocks data...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={fetchStocks} className="retry-btn">Retry</button>
        </div>
      )}

      {!loading && !error && (
        <>
          {filteredStocks.length === 0 ? (
            <div className="no-results">
              <p>No stocks found matching "{searchTerm}"</p>
            </div>
          ) : (
            <div className="stocks-grid">
              {filteredStocks.map((stock) => (
                <StockCard key={stock.name} stock={stock} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
