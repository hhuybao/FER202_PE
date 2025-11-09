# FER202-02 Motorbike Management Application

A comprehensive motorbike management application built with ReactJS, featuring user authentication, product catalog, shopping cart, and more.

## Features

### 1. User Authentication
- Login form with username and password validation
- Success modal upon successful login
- Error alerts for invalid credentials
- Cancel button to clear form
- PropTypes validation for all props

### 2. Motorbike List Page (`/motorbikes`)
- Display all motorbikes with brand, model, year, price, stock, and images
- Search functionality by model name
- Sort by price (Low to High / High to Low)
- Add to cart with automatic stock management
- View details button for each motorbike
- Success notification when items are added to cart

### 3. Motorbike Details Page (`/view/:id`)
- Detailed view of individual motorbike
- Display full information including description
- 404 Not Found page for invalid motorbike IDs
- Navigation back to list

### 4. Shopping Cart Page (`/cart`)
- Display all cart items with quantity and subtotal
- Update quantity for each item
- Remove items from cart (restores stock)
- Calculate and display total amount
- Responsive table layout

## Technologies Used

- **React 19** - Frontend framework
- **React Router DOM** - Client-side routing
- **React Bootstrap** - UI component library
- **Bootstrap 5** - Styling framework
- **Axios** - HTTP client
- **JSON Server** - Mock REST API
- **PropTypes** - Runtime type checking
- **React Hooks** - useState, useEffect, useReducer, useContext

## State Management

- **useReducer** for cart state management
- **useReducer** for bike list management
- **useContext** for global state access
- Context Provider wraps entire application

## Installation

1. Install dependencies:
```bash
npm install
```

2. The following packages are already configured:
   - axios
   - react-router-dom
   - react-bootstrap
   - bootstrap
   - prop-types
   - json-server (dev dependency)

## Running the Application

### Start JSON Server (Terminal 1)
```bash
npm run server
```
This will start the JSON Server on `http://localhost:3001`

### Start React Application (Terminal 2)
```bash
npm start
```
This will start the React app on `http://localhost:3000` (or another port if 3000 is busy)

## Login Credentials

Use the following credentials to login:

- **Username:** admin
- **Password:** admin123

OR

- **Username:** user
- **Password:** user123

## API Endpoints

The JSON Server provides the following endpoints:

- `GET /users` - Get all users
- `GET /motorbikes` - Get all motorbikes
- `GET /motorbikes/:id` - Get specific motorbike
- `PATCH /motorbikes/:id` - Update motorbike (stock)

## Project Structure

```
fer202-02/
├── public/
├── src/
│   ├── api/
│   │   └── api.js              # API service functions
│   ├── components/
│   │   └── Login.js            # Login component with PropTypes
│   ├── context/
│   │   └── BikeContext.js      # Global context with useReducer
│   ├── pages/
│   │   ├── MotorbikeList.js    # Main listing page
│   │   ├── MotorbikeDetails.js # Detail view page
│   │   └── Cart.js             # Shopping cart page
│   ├── reducers/
│   │   ├── bikeReducer.js      # Bike state reducer
│   │   └── cartReducer.js      # Cart state reducer
│   ├── App.js                  # Main app with routing
│   └── index.js
├── db.json                     # JSON Server database
└── package.json
```

## Features Implementation Checklist

✅ ReactJS Application (fer202-02)
✅ JSON Server configuration with db.json
✅ Login form with validation and PropTypes
✅ Modal on successful login
✅ React Router with routes (/motorbikes, /view/:id, /cart)
✅ Motorbike list display
✅ Search by model name
✅ Sort by price
✅ Add to cart functionality
✅ Stock management (decreases on add to cart)
✅ View details page with route parameter
✅ 404 Not Found page for invalid IDs
✅ Cart page with quantity update
✅ Remove from cart (restores stock)
✅ Total calculation
✅ React Bootstrap responsive design
✅ PropTypes validation throughout
✅ Axios for API calls
✅ useReducer and useContext for state management

## Responsive Design

The application is fully responsive and works on:
- Desktop devices
- Tablets
- Mobile phones

All components use React Bootstrap for responsive layouts.

## Notes

- The application uses protected routes - users must login to access motorbike pages
- Stock is automatically managed when adding/removing items from cart
- All API calls are handled with proper error handling
- PropTypes ensure type safety throughout the application
- Context API provides global state access without prop drilling

## Submission

When submitting, ensure you:
1. Delete the `node_modules` folder
2. Include all source code
3. Include screenshots of all features in a Word document named "fer202"
4. Compress to "fptu_fer202.zip"

## Author

FER202 - SU25 Practical Examination 02
