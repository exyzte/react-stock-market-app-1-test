import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStock } from '../context/StockContext';
import './MyStocks.css';

const MyStocks = () => {
  const { myStocks, stocks, getCurrentStockValue } = useStock();
  const navigate = useNavigate();

  const handleSell = (stockName) => {
    navigate(`/sell/${stockName}`);
  };

  const getStockInfo = (stockName) => {
    const stock = stocks.find(s => s.name === stockName);
    return stock || { current: myStocks[stockName]?.averagePrice || 0 };
  };

  const totalValue = getCurrentStockValue();

  const myStocksList = Object.keys(myStocks);

  return (
    <div className="my-stocks-page">
      <div className="page-header">
        <h1>My Stocks Portfolio</h1>
        <p>Manage your stock investments</p>
      </div>

      {myStocksList.length === 0 ? (
        <div className="empty-portfolio">
          <p>You haven't purchased any stocks yet.</p>
          <button onClick={() => navigate('/')} className="browse-btn">
            Browse Stocks
          </button>
        </div>
      ) : (
        <>
          <div className="stocks-list">
            {myStocksList.map((stockName) => {
              const stockInfo = getStockInfo(stockName);
              const quantity = myStocks[stockName].quantity;
              const currentValue = quantity * stockInfo.current;

              return (
                <div 
                  key={stockName} 
                  className="stock-item"
                  data-testid={stockName}
                >
                  <div className="stock-info">
                    <h3 className="stock-name" data-testid={stockName}>
                      {stockName}
                    </h3>
                    <div className="stock-details">
                      <span className="stock-quantity">
                        Quantity: {quantity} shares
                      </span>
                      <span className="stock-current-price">
                        Current Price: ₹{stockInfo.current.toFixed(2)}
                      </span>
                      <span className="stock-value">
                        Total Value: ₹{currentValue.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button 
                    className="sell-btn"
                    onClick={() => handleSell(stockName)}
                    data-testid="sell"
                  >
                    Sell
                  </button>
                </div>
              );
            })}
          </div>

          <div className="portfolio-summary">
            <h2>Portfolio Summary</h2>
            <div className="summary-item">
              <span className="summary-label">Total Portfolio Value:</span>
              <span className="summary-value" data-testid="totalPrice">
                ₹{totalValue.toFixed(2)}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MyStocks;
