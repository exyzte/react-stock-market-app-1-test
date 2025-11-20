import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { useStock } from '../context/StockContext';
import './StockCard.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const StockCard = ({ stock }) => {
  const { cart, updateCartQuantity, buyStock } = useStock();
  const [quantity, setQuantity] = useState((cart && cart[stock.name]?.quantity) || 0);

  useEffect(() => {
    setQuantity(cart[stock.name]?.quantity || 0);
  }, [cart, stock.name]);

  const handleIncrement = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    updateCartQuantity(stock.name, newQuantity);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      updateCartQuantity(stock.name, newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (quantity > 0) {
      const success = buyStock(stock.name, quantity, stock.current);
      if (success) {
        alert(`Successfully bought ${quantity} shares of ${stock.name}`);
        setQuantity(0);
      } else {
        alert('Insufficient funds!');
      }
    }
  };

  // Prepare chart data
  const chartData = {
    labels: stock.timeline.map((_, index) => `T${index + 1}`),
    datasets: [
      {
        label: stock.name,
        data: stock.timeline,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: false
      }
    }
  };

  const totalPrice = quantity * stock.current;

  return (
    <div className="stock-card" data-testid={stock.name}>
      <div className="stock-header">
        <h3 className="stock-name" data-testid={stock.name}>{stock.name}</h3>
        <div className="stock-price">₹{stock.current.toFixed(2)}</div>
      </div>

      <div className="chart-container">
        <Line data={chartData} options={chartOptions} />
      </div>

      <div className="stock-controls">
        <div className="quantity-controls">
          <button 
            className="control-btn decrement-btn" 
            onClick={handleDecrement}
            data-testid="decrement"
          >
            -
          </button>
          <span className="quantity" data-testid="quantity">{quantity}</span>
          <button 
            className="control-btn increment-btn" 
            onClick={handleIncrement}
            data-testid="increment"
          >
            +
          </button>
        </div>

        <div className="total-price" data-testid="totalPrice">
          Total: ₹{totalPrice.toFixed(2)}
        </div>

        <button 
          className="add-cart-btn" 
          onClick={handleAddToCart}
          data-testid={`addCart-${stock.name}`}
          disabled={quantity === 0}
        >
          Buy Stock
        </button>
      </div>
    </div>
  );
};

export default StockCard;
