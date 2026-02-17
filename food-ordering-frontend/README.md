# Food Ordering System Frontend

A modern React TypeScript frontend for the Food Ordering System, designed to work with the Spring Boot backend.

## Features

### 🔐 Authentication
- User registration and login
- JWT token-based authentication
- Secure password handling

### 🏪 Restaurant Browsing
- View all available restaurants
- Search restaurants by name or address
- Browse restaurant menus
- Beautiful restaurant cards with details

### 🛒 Shopping Cart
- Add items to cart with quantity selection
- Update quantities or remove items
- Real-time cart total calculation
- Smooth cart slide-out interface

### 📋 Order Management
- Place orders with multiple items
- Order confirmation system
- View order history
- Generate and view bills

### 🎨 Modern UI/UX
- Responsive design for all devices
- Clean, modern interface with Tailwind CSS
- Smooth animations and transitions
- Intuitive navigation with bottom tabs

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Axios** for API communication
- **Lucide React** for icons
- **JWT** for authentication

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Running Spring Boot backend on port 8080

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd food-ordering-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

### Backend Configuration

The frontend is configured to connect to the Spring Boot backend at `http://localhost:8080`. Make sure your backend is running before using the frontend.

If you need to change the backend URL, update the `API_BASE_URL` in `src/services/api.ts`.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Cart.tsx        # Shopping cart component
│   ├── Header.tsx      # Navigation header
│   ├── Login.tsx       # Login form
│   ├── Signup.tsx      # Registration form
│   ├── MenuItemCard.tsx# Menu item display
│   ├── RestaurantCard.tsx# Restaurant display
│   └── OrderHistory.tsx# Order history view
├── context/            # React context providers
│   ├── AuthContext.tsx # Authentication state
│   └── CartContext.tsx # Shopping cart state
├── pages/              # Main page components
│   ├── AuthPage.tsx    # Authentication page
│   └── HomePage.tsx    # Main application page
├── services/           # API communication
│   └── api.ts         # Backend API calls
├── types/              # TypeScript type definitions
│   └── index.ts       # All application types
└── utils/              # Utility functions
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Features Overview

### Authentication Flow
1. Users can register with username, password, name, and contact
2. Login with username and password
3. JWT token stored in localStorage for session management
4. Auto-logout and redirect on token expiry

### Restaurant & Menu Browsing
1. Browse all available restaurants
2. Search functionality for restaurants
3. Click on restaurant to view menu
4. Search menu items within restaurant
5. Add items to cart with quantity selection

### Cart & Ordering
1. Add multiple items from different restaurants
2. Adjust quantities or remove items
3. View total price calculation
4. Place order (creates order in backend)
5. Order confirmation with success message

### Order History
1. View all past orders
2. Expand orders to see item details
3. Generate bills for orders
4. View order timestamps and totals

## API Integration

The frontend integrates with the following backend endpoints:

- `POST /customers/signup` - User registration
- `POST /customers/login` - User authentication
- `GET /restaurants` - Get all restaurants
- `GET /menu/restaurant/{id}` - Get restaurant menu
- `POST /orders` - Create new order
- `POST /orders/{id}/items` - Add items to order
- `GET /orders/customer/{id}` - Get customer orders
- `POST /orders/bill` - Generate order bill

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Contributing

1. Follow the existing code style
2. Use TypeScript for type safety
3. Add proper error handling
4. Test on multiple screen sizes
5. Update documentation for new features

## License

This project is part of a educational assignment and is not intended for commercial use.