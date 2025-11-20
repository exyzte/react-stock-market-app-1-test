# Stock Market App

A React-based stock market trading application that allows users to view real-time stock information, buy and sell stocks, and manage their investment portfolio.

## Features

### 1. Home Dashboard
- Displays stock information from all companies
- Real-time stock charts using Chart.js
- Search functionality to filter stocks
- Each stock card shows:
  - Company name
  - Current stock price
  - Real-time chart
  - Buy controls (increment/decrement quantity)
  - Buy stock button

### 2. My Stocks Page
- View all purchased stocks
- Display quantity and current value
- Sell functionality for each stock
- Total portfolio value calculation

### 3. My Fund Page
- Initial fund: ₹10,000
- Displays total fund available
- Shows stock investment amount
- Displays remaining balance
- Visual fund allocation chart

### 4. Sell Stock Form
- Enter quantity to sell
- Validates available shares
- Updates fund and portfolio on sale

## Technical Stack

- **Frontend**: React.js
- **Routing**: React Router DOM v6
- **Charts**: Chart.js with react-chartjs-2
- **State Management**: React Context API
- **Styling**: CSS
- **Port**: 5000 (configurable in package.json)

## Data Source

Stock data is fetched from:
`https://s3-ap-southeast-1.amazonaws.com/he-public-data/db12a41f8.json`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will run on port 3000 by default. To run on port 5000, set the PORT environment variable:
```bash
PORT=5000 npm start
```

## Project Structure

```
Stock Market App/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StockCard.js
│   │   ├── StockCard.css
│   │   ├── SellForm.js
│   │   └── SellForm.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── MyStocks.js
│   │   ├── MyStocks.css
│   │   ├── MyFund.js
│   │   └── MyFund.css
│   ├── context/
│   │   └── StockContext.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Test IDs

The application includes data-testid attributes for testing:

### Navigation
- Home link: `data-testid="Home"`
- My Stocks link: `data-testid="My_Stocks"`
- My Fund link: `data-testid="My_Fund"`

### Home Page
- Search input: `data-testid="search"`
- Stock card: `data-testid="<company-name>"`
- Add to cart button: `data-testid="addCart-<company-name>"`
- Increment button: `data-testid="increment"`
- Decrement button: `data-testid="decrement"`
- Quantity display: `data-testid="quantity"`
- Total price: `data-testid="totalPrice"`

### My Stocks Page
- Stock item: `data-testid="<company-name>"`
- Company name: `data-testid="<company-name>"`
- Sell button: `data-testid="sell"`
- Total portfolio price: `data-testid="totalPrice"`

### Sell Form
- Form: `data-testid="form"`
- Sell button: `data-testid="sell"`

### My Fund Page
- Total fund: `data-testid="fund"`
- Stock investment: `data-testid="stock-fund"`

## Features Implementation

### State Management
- Uses React Context API for global state
- LocalStorage for data persistence
- State includes:
  - Stock list from API
  - User portfolio (myStocks)
  - Shopping cart
  - Total fund (₹10,000 initial)
  - Stock investment amount

### Buy Stock Flow
1. User browses stocks on Home page
2. Increments/decrements desired quantity
3. Clicks "Buy Stock" button
4. System validates sufficient funds
5. Updates portfolio and deducts from available fund
6. Resets cart for that stock

### Sell Stock Flow
1. User navigates to My Stocks page
2. Clicks "Sell" button on desired stock
3. Redirected to sell form with stock details
4. Enters quantity to sell
5. System validates available shares
6. Updates portfolio and adds to available fund

## Notes

- All prices are in Indian Rupees (₹)
- Stock data is fetched on initial page load
- User data persists in localStorage across sessions
- Responsive design for mobile and desktop
- Real-time chart updates based on timeline data from API
