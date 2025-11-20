import React, { createContext, useState, useContext, useEffect } from 'react';

const StockContext = createContext();

export const useStock = () => {
  const context = useContext(StockContext);
  if (!context) {
    throw new Error('useStock must be used within a StockProvider');
  }
  return context;
};

export const StockProvider = ({ children }) => {
  const [stocks, setStocks] = useState([]);
  const [myStocks, setMyStocks] = useState({});
  const [totalFund, setTotalFund] = useState(10000);
  const [stockInvestment, setStockInvestment] = useState(0);
  const [cart, setCart] = useState({});

  // Load data from localStorage on mount
  useEffect(() => {
    const savedMyStocks = localStorage.getItem('myStocks');
    const savedTotalFund = localStorage.getItem('totalFund');
    const savedStockInvestment = localStorage.getItem('stockInvestment');
    const savedCart = localStorage.getItem('cart');

    if (savedMyStocks) setMyStocks(JSON.parse(savedMyStocks));
    if (savedTotalFund) setTotalFund(parseFloat(savedTotalFund));
    if (savedStockInvestment) setStockInvestment(parseFloat(savedStockInvestment));
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('myStocks', JSON.stringify(myStocks));
  }, [myStocks]);

  useEffect(() => {
    localStorage.setItem('totalFund', totalFund.toString());
  }, [totalFund]);

  useEffect(() => {
    localStorage.setItem('stockInvestment', stockInvestment.toString());
  }, [stockInvestment]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (stockName, quantity, price) => {
    setCart(prev => ({
      ...prev,
      [stockName]: {
        quantity: (prev[stockName]?.quantity || 0) + quantity,
        price: price
      }
    }));
  };

  const updateCartQuantity = (stockName, quantity) => {
    if (quantity <= 0) {
      const newCart = { ...cart };
      delete newCart[stockName];
      setCart(newCart);
    } else {
      setCart(prev => ({
        ...prev,
        [stockName]: {
          ...prev[stockName],
          quantity: quantity
        }
      }));
    }
  };

  const buyStock = (stockName, quantity, price) => {
    const totalCost = quantity * price;
    
    if (totalFund >= totalCost) {
      setMyStocks(prev => ({
        ...prev,
        [stockName]: {
          quantity: (prev[stockName]?.quantity || 0) + quantity,
          averagePrice: prev[stockName] 
            ? ((prev[stockName].quantity * prev[stockName].averagePrice) + (quantity * price)) / ((prev[stockName].quantity || 0) + quantity)
            : price
        }
      }));
      
      setTotalFund(prev => prev - totalCost);
      setStockInvestment(prev => prev + totalCost);
      
      // Remove from cart after buying
      const newCart = { ...cart };
      delete newCart[stockName];
      setCart(newCart);
      
      return true;
    }
    return false;
  };

  const sellStock = (stockName, quantity) => {
    if (myStocks[stockName] && myStocks[stockName].quantity >= quantity) {
      const stock = stocks.find(s => s.name === stockName);
      const currentPrice = stock ? stock.current : myStocks[stockName].averagePrice;
      const totalValue = quantity * currentPrice;
      
      const remainingQuantity = myStocks[stockName].quantity - quantity;
      
      if (remainingQuantity === 0) {
        const newMyStocks = { ...myStocks };
        delete newMyStocks[stockName];
        setMyStocks(newMyStocks);
      } else {
        setMyStocks(prev => ({
          ...prev,
          [stockName]: {
            ...prev[stockName],
            quantity: remainingQuantity
          }
        }));
      }
      
      setTotalFund(prev => prev + totalValue);
      setStockInvestment(prev => prev - (quantity * myStocks[stockName].averagePrice));
      
      return true;
    }
    return false;
  };

  const getCurrentStockValue = () => {
    let totalValue = 0;
    Object.keys(myStocks).forEach(stockName => {
      const stock = stocks.find(s => s.name === stockName);
      if (stock) {
        totalValue += myStocks[stockName].quantity * stock.current;
      }
    });
    return totalValue;
  };

  const value = {
    stocks,
    setStocks,
    myStocks,
    totalFund,
    stockInvestment,
    cart,
    addToCart,
    updateCartQuantity,
    buyStock,
    sellStock,
    getCurrentStockValue
  };

  return (
    <StockContext.Provider value={value}>
      {children}
    </StockContext.Provider>
  );
};
