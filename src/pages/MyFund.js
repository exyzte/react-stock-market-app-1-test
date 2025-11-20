import React from 'react';
import { useStock } from '../context/StockContext';
import './MyFund.css';

const MyFund = () => {
  const { totalFund, stockInvestment } = useStock();

  const initialFund = 10000;
  const remainingFund = totalFund;
  const totalInvestment = stockInvestment;

  return (
    <div className="my-fund-page">
      <div className="page-header">
        <h1>My Fund</h1>
        <p>Track your financial portfolio</p>
      </div>

      <div className="fund-container">
        <div className="fund-card initial-fund-card">
          <div className="fund-icon">💰</div>
          <h2>Initial Fund</h2>
          <p className="fund-amount">₹{initialFund.toFixed(2)}</p>
          <p className="fund-description">Starting balance</p>
        </div>

        <div className="fund-card investment-card">
          <div className="fund-icon">📈</div>
          <h2>Stock Investment</h2>
          <p className="fund-amount" data-testid="stock-fund">
            ₹{totalInvestment.toFixed(2)}
          </p>
          <p className="fund-description">Total invested in stocks</p>
        </div>

        <div className="fund-card remaining-fund-card">
          <div className="fund-icon">💵</div>
          <h2>Available Fund</h2>
          <p className="fund-amount" data-testid="fund">
            ₹{remainingFund.toFixed(2)}
          </p>
          <p className="fund-description">Cash available for investment</p>
        </div>
      </div>

      <div className="fund-summary">
        <h2>Fund Summary</h2>
        <div className="summary-details">
          <div className="summary-row">
            <span className="summary-label">Total Assets:</span>
            <span className="summary-value">
              ₹{(remainingFund + totalInvestment).toFixed(2)}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Investment Percentage:</span>
            <span className="summary-value">
              {((totalInvestment / initialFund) * 100).toFixed(2)}%
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Available Percentage:</span>
            <span className="summary-value">
              {((remainingFund / initialFund) * 100).toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <div className="fund-progress">
        <h3>Fund Allocation</h3>
        <div className="progress-bar">
          <div 
            className="progress-fill investment"
            style={{ width: `${(totalInvestment / initialFund) * 100}%` }}
          ></div>
          <div 
            className="progress-fill remaining"
            style={{ width: `${(remainingFund / initialFund) * 100}%` }}
          ></div>
        </div>
        <div className="progress-legend">
          <div className="legend-item">
            <span className="legend-color investment"></span>
            <span>Invested</span>
          </div>
          <div className="legend-item">
            <span className="legend-color remaining"></span>
            <span>Available</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyFund;
