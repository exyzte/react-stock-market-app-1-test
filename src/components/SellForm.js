import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStock } from '../context/StockContext';
import './SellForm.css';

const SellForm = () => {
  const { stockName } = useParams();
  const navigate = useNavigate();
  const { myStocks, sellStock } = useStock();
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');

  const stockData = myStocks[stockName];

  if (!stockData) {
    return (
      <div className="sell-form-page">
        <div className="error-container">
          <h2>Stock Not Found</h2>
          <p>You don't own any shares of {stockName}</p>
          <button onClick={() => navigate('/My_Stocks')} className="back-btn">
            Back to My Stocks
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const quantityNum = parseInt(quantity);

    if (!quantity || quantityNum <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    if (quantityNum > stockData.quantity) {
      setError(`You only have ${stockData.quantity} shares available`);
      return;
    }

    const success = sellStock(stockName, quantityNum);
    
    if (success) {
      alert(`Successfully sold ${quantityNum} shares of ${stockName}`);
      navigate('/My_Stocks');
    } else {
      setError('Failed to sell stock. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate('/My_Stocks');
  };

  return (
    <div className="sell-form-page">
      <div className="form-container" data-testid="form">
        <h1>Sell Stock</h1>
        
        <div className="stock-summary">
          <h2>{stockName}</h2>
          <p>Available Shares: {stockData.quantity}</p>
          <p>Average Purchase Price: ₹{stockData.averagePrice.toFixed(2)}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              type="text"
              id="companyName"
              value={stockName}
              disabled
              className="form-input disabled"
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity to Sell</label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter number of shares"
              min="1"
              max={stockData.quantity}
              className="form-input"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="form-actions">
            <button 
              type="submit" 
              className="sell-btn"
              data-testid="sell"
            >
              Sell Stock
            </button>
            <button 
              type="button" 
              onClick={handleCancel}
              className="cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SellForm;
