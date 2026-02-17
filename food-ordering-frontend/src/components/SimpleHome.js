import React, { useState, useEffect } from 'react';
import { restaurantAPI, menuAPI, orderAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import BillConfirmationDialog from './BillConfirmationDialog';
import OrderHistory from './OrderHistory';

const SimpleHome = () => {
  const { customer, logout } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showBillDialog, setShowBillDialog] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    setLoading(true);
    try {
      const data = await restaurantAPI.getAllRestaurants();
      setRestaurants(data);
    } catch (error) {
      console.error('Error loading restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestaurantSelect = async (restaurant) => {
    setSelectedRestaurant(restaurant);
    setLoading(true);
    try {
      const menu = await menuAPI.getMenuByRestaurant(restaurant.id);
      setMenuItems(menu);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (menuItem, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.menuItem.id === menuItem.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { menuItem, quantity }];
      }
    });
  };

  const removeFromCart = (menuItemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.menuItem.id !== menuItemId));
  };

  const updateCartQuantity = (menuItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(menuItemId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.menuItem.id === menuItemId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handlePlaceOrder = () => {
    console.log('handlePlaceOrder called', { customer, cartItems: cartItems.length });
    if (!customer || cartItems.length === 0) {
      alert('Please add items to cart and make sure you are logged in.');
      return;
    }
    setShowBillDialog(true);
  };

  const confirmOrder = async () => {
    console.log('confirmOrder called', { customer, cartItems: cartItems.length });
    if (!customer || cartItems.length === 0) {
      alert('No items in cart or user not logged in.');
      return;
    }

    setLoading(true);
    try {
      console.log('Creating order for customer:', customer.id);
      // Create order
      const order = await orderAPI.createOrder(customer.id);
      console.log('Order created:', order);
      
      // Add items to order
      for (const item of cartItems) {
        console.log('Adding item to order:', item);
        await orderAPI.addOrderItem(order.id, item.menuItem.id, item.quantity);
      }
      
      alert('Order placed successfully! Order ID: #' + order.id);
      setCartItems([]);
      setShowCart(false);
      setShowBillDialog(false);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMenuItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Styles
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
  };

  const headerStyle = {
    backgroundColor: 'white',
    padding: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const logoStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#ea580c',
  };

  const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  };

  const cartButtonStyle = {
    backgroundColor: '#ea580c',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    position: 'relative',
  };

  const cartBadgeStyle = {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#dc2626',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const mainStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '24px',
  };

  const searchStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '24px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  };

  const cartOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1000,
    display: showCart ? 'flex' : 'none',
    justifyContent: 'flex-end',
  };

  const cartStyle = {
    backgroundColor: 'white',
    width: '400px',
    height: '100%',
    padding: '20px',
    overflowY: 'auto',
  };

  const backButtonStyle = {
    backgroundColor: '#6b7280',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '20px',
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={logoStyle}>🍽️ FoodHub</div>
        <div style={userInfoStyle}>
          <span>Welcome, {customer?.username}!</span>
          <button 
            onClick={() => setShowOrderHistory(!showOrderHistory)} 
            style={{ ...backButtonStyle, margin: 0, backgroundColor: '#3b82f6' }}
          >
            📋 {showOrderHistory ? 'Home' : 'Orders'}
          </button>
          <button 
            onClick={() => setShowCart(true)} 
            style={cartButtonStyle}
          >
            🛒 Cart
            {getTotalItems() > 0 && (
              <span style={cartBadgeStyle}>{getTotalItems()}</span>
            )}
          </button>
          <button 
            onClick={logout}
            style={{ ...backButtonStyle, margin: 0 }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      {showOrderHistory ? (
        <OrderHistory />
      ) : (
        <main style={mainStyle}>
          {selectedRestaurant && (
            <button 
              onClick={() => { setSelectedRestaurant(null); setMenuItems([]); setSearchTerm(''); }}
              style={backButtonStyle}
            >
              ← Back to Restaurants
            </button>
          )}

          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
            {selectedRestaurant ? selectedRestaurant.name : 'Restaurants'}
          </h1>
          <p style={{ color: '#666', marginBottom: '24px' }}>
            {selectedRestaurant 
              ? `Delicious food from ${selectedRestaurant.name}`
              : 'Discover amazing food from local restaurants'
            }
          </p>

          <input
            type="text"
            placeholder={selectedRestaurant ? "Search menu items..." : "Search restaurants..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchStyle}
          />

          {loading && (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div>Loading...</div>
            </div>
          )}

          {!loading && (
            <div style={gridStyle}>
              {selectedRestaurant ? (
                // Menu Items
                filteredMenuItems.length > 0 ? (
                  filteredMenuItems.map((item) => (
                    <div key={item.id} style={cardStyle}>
                      <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
                        {item.name}
                      </h3>
                      <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#16a34a', marginBottom: '16px' }}>
                        ₹{item.price}
                      </p>
                      <button
                        onClick={() => addToCart(item)}
                        style={{
                          backgroundColor: '#ea580c',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))
                ) : (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
                    <p style={{ color: '#666', fontSize: '18px' }}>No menu items found.</p>
                  </div>
                )
              ) : (
                // Restaurants
                filteredRestaurants.length > 0 ? (
                  filteredRestaurants.map((restaurant) => (
                    <div 
                      key={restaurant.id} 
                      style={cardStyle}
                      onClick={() => handleRestaurantSelect(restaurant)}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
                        {restaurant.name}
                      </h3>
                      <p style={{ color: '#666', marginBottom: '16px' }}>
                        📍 {restaurant.address}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: '#fbbf24' }}>⭐⭐⭐⭐⭐ (4.5)</span>
                        <span style={{ color: '#16a34a', fontWeight: 'bold' }}>Open Now</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
                    <p style={{ color: '#666', fontSize: '18px' }}>No restaurants found.</p>
                  </div>
                )
              )}
            </div>
          )}
        </main>
      )}

      {/* Cart Overlay */}
      <div style={cartOverlayStyle} onClick={() => setShowCart(false)}>
        <div style={cartStyle} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Your Cart</h2>
            <button 
              onClick={() => setShowCart(false)}
              style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
            >
              ✕
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: '#666' }}>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '20px' }}>
                {cartItems.map((item) => (
                  <div key={item.menuItem.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '12px',
                    backgroundColor: '#f9fafb',
                    borderRadius: '6px',
                    marginBottom: '8px'
                  }}>
                    <div>
                      <h4 style={{ margin: 0, marginBottom: '4px' }}>{item.menuItem.name}</h4>
                      <p style={{ margin: 0, color: '#666' }}>₹{item.menuItem.price}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button 
                        onClick={() => updateCartQuantity(item.menuItem.id, item.quantity - 1)}
                        style={{ backgroundColor: '#e5e7eb', border: 'none', borderRadius: '4px', width: '24px', height: '24px', cursor: 'pointer' }}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.menuItem.id, item.quantity + 1)}
                        style={{ backgroundColor: '#e5e7eb', border: 'none', borderRadius: '4px', width: '24px', height: '24px', cursor: 'pointer' }}
                      >
                        +
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.menuItem.id)}
                        style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', width: '24px', height: '24px', cursor: 'pointer' }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold' }}>Total:</span>
                  <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#16a34a' }}>
                    ₹{getTotalPrice().toFixed(2)}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    style={{
                      flex: 1,
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      padding: '12px',
                      borderRadius: '6px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      opacity: loading ? 0.7 : 1,
                    }}
                  >
                    📄 Review Order
                  </button>
                  <button
                    onClick={confirmOrder}
                    disabled={loading || cartItems.length === 0}
                    style={{
                      flex: 1,
                      backgroundColor: '#16a34a',
                      color: 'white',
                      border: 'none',
                      padding: '12px',
                      borderRadius: '6px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      opacity: loading ? 0.7 : 1,
                    }}
                  >
                    {loading ? 'Placing...' : '✅ Place Order'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bill Confirmation Dialog */}
      <BillConfirmationDialog
        isOpen={showBillDialog}
        onClose={() => setShowBillDialog(false)}
        onConfirm={confirmOrder}
        cartItems={cartItems}
        totalPrice={getTotalPrice()}
        customer={customer}
      />
    </div>
  );
};

export default SimpleHome;






