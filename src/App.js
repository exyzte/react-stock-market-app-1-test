import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { StockProvider } from './context/StockContext';
import Home from './pages/Home';
import MyStocks from './pages/MyStocks';
import MyFund from './pages/MyFund';
import SellForm from './components/SellForm';
import './App.css';

function App() {
  console.log('App component rendering');
  return (
    <StockProvider>
      <Router>
        <div className="App">
          <nav className="navbar">
            <div className="nav-container">
              <h1 className="logo">Stock Market App</h1>
              <div className="nav-links">
                <Link to="/" data-testid="Home" className="nav-link">Home</Link>
                <Link to="/My_Stocks" data-testid="My_Stocks" className="nav-link">My Stocks</Link>
                <Link to="/My_Fund" data-testid="My_Fund" className="nav-link">My Fund</Link>
              </div>
            </div>
          </nav>
          
          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/My_Stocks" element={<MyStocks />} />
              <Route path="/My_Fund" element={<MyFund />} />
              <Route path="/sell/:stockName" element={<SellForm />} />
            </Routes>
          </div>
        </div>
      </Router>
    </StockProvider>
  );
}

export default App;
