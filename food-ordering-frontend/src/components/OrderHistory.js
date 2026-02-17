import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const OrderHistory = () => {
  const { customer } = useAuth();
  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState({});
  const [expandedOrders, setExpandedOrders] = useState(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (customer) {
      loadOrders();
    }
  }, [customer]);

  const loadOrders = async () => {
    if (!customer) return;
    
    setLoading(true);
    try {
      const ordersData = await orderAPI.getOrdersByCustomer(customer.id);
      console.log('Fetched customer orders:', ordersData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadOrderItems = async (orderId) => {
    try {
      const items = await orderAPI.getOrderedItems(orderId);
      console.log('Loaded order items:', items);
      setOrderItems(prev => ({ ...prev, [orderId]: items }));
    } catch (error) {
      console.error('Error loading order items:', error);
      // If API fails, try to get items from the order object itself
      const order = orders.find(o => o.id === orderId);
      if (order && order.orderItems) {
        console.log('Using order items from order object:', order.orderItems);
        setOrderItems(prev => ({ ...prev, [orderId]: order.orderItems }));
      }
    }
  };

  const calculateOrderTotal = (orderId) => {
    const items = orderItems[orderId] || [];
    return items.reduce((total, item) => {
      const price = item.menuItem?.price || 0;
      const quantity = item.quantity || 0;
      return total + (price * quantity);
    }, 0);
  };

  const toggleOrderExpansion = async (orderId) => {
    const newExpanded = new Set(expandedOrders);
    if (expandedOrders.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
      if (!orderItems[orderId]) {
        await loadOrderItems(orderId);
      }
    }
    setExpandedOrders(newExpanded);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f9fafb',
    minHeight: '100vh',
  };

  const headerStyle = {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '20px',
  };

  const titleStyle = {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px',
  };

  const subtitleStyle = {
    color: '#666',
    fontSize: '16px',
  };

  const orderCardStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  };

  const orderHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
  };

  const orderInfoStyle = {
    flex: 1,
  };

  const orderTitleStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '4px',
  };

  const orderDateStyle = {
    color: '#666',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  };

  const buttonGroupStyle = {
    display: 'flex',
    gap: '8px',
  };

  const buttonStyle = {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
  };

  const expandButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#6b7280',
    color: 'white',
  };

  const itemsCardStyle = {
    backgroundColor: '#f9fafb',
    borderRadius: '6px',
    padding: '16px',
    marginTop: '16px',
  };

  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    backgroundColor: 'white',
    borderRadius: '6px',
    marginBottom: '8px',
  };

  const itemInfoStyle = {
    flex: 1,
  };

  const itemNameStyle = {
    fontWeight: 'bold',
    marginBottom: '4px',
  };

  const itemPriceStyle = {
    color: '#666',
    fontSize: '14px',
  };

  const itemQuantityStyle = {
    textAlign: 'right',
  };

  const itemTotalStyle = {
    color: '#16a34a',
    fontWeight: 'bold',
  };

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#666',
  };

  const emptyIconStyle = {
    fontSize: '64px',
    marginBottom: '16px',
  };

  const loadingStyle = {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666',
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>Loading your orders...</div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Order History</h1>
        <p style={subtitleStyle}>View your past orders and items</p>
      </div>

      {orders.length === 0 ? (
        <div style={emptyStateStyle}>
          <div style={emptyIconStyle}>📋</div>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px', color: '#666' }}>
            No Orders Yet
          </h3>
          <p style={{ fontSize: '16px' }}>Start ordering to see your order history here!</p>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order.id} style={orderCardStyle}>
              <div style={orderHeaderStyle}>
                <div style={orderInfoStyle}>
                  <h3 style={orderTitleStyle}>Order #{order.id}</h3>
                  <p style={orderDateStyle}>
                    🕒 {formatDate(order.orderTime)}
                  </p>
                </div>
                
                <div style={buttonGroupStyle}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>
                    Total: ₹{orderItems[order.id] ? calculateOrderTotal(order.id).toFixed(2) : 'Loading...'}
                  </span>
                  
                  <button
                    onClick={() => toggleOrderExpansion(order.id)}
                    style={expandButtonStyle}
                  >
                    {expandedOrders.has(order.id) ? '🔽 Hide Items' : '🔍 View Items'}
                  </button>
                </div>
              </div>

              {/* Order Items */}
              {expandedOrders.has(order.id) && orderItems[order.id] && (
                <div style={itemsCardStyle}>
                  <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>
                    Order Items
                  </h4>
                  <div>
                    {orderItems[order.id] && orderItems[order.id].map((item) => (
                      <div key={item.id} style={itemStyle}>
                        <div style={itemInfoStyle}>
                          <h5 style={itemNameStyle}>{item.menuItem?.name || 'Unknown Item'}</h5>
                          <p style={itemPriceStyle}>₹{item.menuItem?.price || 0} each</p>
                        </div>
                        <div style={itemQuantityStyle}>
                          <p style={{ margin: 0, fontWeight: 'bold' }}>Qty: {item.quantity || 0}</p>
                          <p style={itemTotalStyle}>
                            ₹{((item.menuItem?.price || 0) * (item.quantity || 0)).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
