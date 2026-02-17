import React from 'react';

const BillConfirmationDialog = ({ isOpen, onClose, onConfirm, cartItems, totalPrice, customer }) => {
  console.log('BillConfirmationDialog render', { isOpen, cartItems: cartItems?.length, totalPrice, customer });
  
  if (!isOpen) return null;

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  };

  const dialogStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '0',
    maxWidth: '500px',
    width: '100%',
    maxHeight: '90vh',
    overflow: 'hidden',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  };

  const headerStyle = {
    background: 'linear-gradient(135deg, #ea580c 0%, #dc2626 100%)',
    color: 'white',
    padding: '24px',
    textAlign: 'center',
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '8px',
  };

  const subtitleStyle = {
    fontSize: '16px',
    opacity: 0.9,
  };

  const contentStyle = {
    padding: '24px',
  };

  const billHeaderStyle = {
    textAlign: 'center',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '2px solid #f3f4f6',
  };

  const restaurantNameStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: '8px',
  };

  const billInfoStyle = {
    fontSize: '14px',
    color: '#6b7280',
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '4px',
  };

  const itemsSectionStyle = {
    marginBottom: '24px',
  };

  const sectionTitleStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: '16px',
    paddingBottom: '8px',
    borderBottom: '1px solid #e5e7eb',
  };

  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #f3f4f6',
  };

  const itemNameStyle = {
    fontSize: '16px',
    fontWeight: '500',
    color: '#374151',
  };

  const itemDetailsStyle = {
    fontSize: '14px',
    color: '#6b7280',
    marginTop: '2px',
  };

  const itemPriceStyle = {
    textAlign: 'right',
  };

  const itemQuantityStyle = {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '4px',
  };

  const itemTotalStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#16a34a',
  };

  const totalSectionStyle = {
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '24px',
  };

  const totalRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  };

  const totalLabelStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#374151',
  };

  const totalAmountStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#16a34a',
  };

  const customerInfoStyle = {
    backgroundColor: '#f0f9ff',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '24px',
  };

  const customerTitleStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: '8px',
  };

  const customerDetailStyle = {
    fontSize: '14px',
    color: '#1e40af',
    marginBottom: '4px',
  };

  const buttonSectionStyle = {
    display: 'flex',
    gap: '12px',
  };

  const buttonStyle = {
    flex: 1,
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.2s',
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#6b7280',
    color: 'white',
  };

  const confirmButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#16a34a',
    color: 'white',
  };

  const handleConfirm = () => {
    console.log('Bill confirmation - confirming order', { cartItems: cartItems.length, totalPrice, customer });
    onConfirm();
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  // Group items by restaurant
  const groupedItems = cartItems.reduce((acc, item) => {
    const restaurantName = item.menuItem.restaurant?.name || 'Unknown Restaurant';
    if (!acc[restaurantName]) {
      acc[restaurantName] = [];
    }
    acc[restaurantName].push(item);
    return acc;
  }, {});

  return (
    <div style={overlayStyle} onClick={handleCancel}>
      <div style={dialogStyle} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={headerStyle}>
          <h2 style={titleStyle}>📄 Order Confirmation</h2>
          <p style={subtitleStyle}>Please review your order before confirming</p>
        </div>

        {/* Content */}
        <div style={contentStyle}>
          {/* Bill Header */}
          <div style={billHeaderStyle}>
            <div style={restaurantNameStyle}>🍽️ FoodHub Order</div>
            <div style={billInfoStyle}>
              <span>Order Date:</span>
              <span>{new Date().toLocaleDateString('en-IN')}</span>
            </div>
            <div style={billInfoStyle}>
              <span>Order Time:</span>
              <span>{new Date().toLocaleTimeString('en-IN')}</span>
            </div>
          </div>

          {/* Customer Information */}
          <div style={customerInfoStyle}>
            <div style={customerTitleStyle}>👤 Customer Information</div>
            <div style={customerDetailStyle}>
              <strong>Name:</strong> {customer?.username || 'Guest'}
            </div>
            <div style={customerDetailStyle}>
              <strong>Customer ID:</strong> #{customer?.id || 'N/A'}
            </div>
          </div>

          {/* Order Items */}
          <div style={itemsSectionStyle}>
            <h3 style={sectionTitleStyle}>🍽️ Order Items</h3>
            {Object.entries(groupedItems).map(([restaurantName, items]) => (
              <div key={restaurantName}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#ea580c', marginBottom: '12px', paddingBottom: '4px', borderBottom: '1px solid #fed7aa' }}>
                  🏪 {restaurantName}
                </div>
                {items.map((item, index) => (
                  <div key={index} style={itemStyle}>
                    <div>
                      <div style={itemNameStyle}>{item.menuItem?.name || 'Unknown Item'}</div>
                      <div style={itemDetailsStyle}>₹{item.menuItem?.price || 0} per item</div>
                    </div>
                        <div style={itemPriceStyle}>
                          <div style={itemQuantityStyle}>Qty: {item.quantity || 0}</div>
                          <div style={itemTotalStyle}>₹{((item.menuItem?.price || 0) * (item.quantity || 0)).toFixed(2)}</div>
                        </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Total */}
          <div style={totalSectionStyle}>
            <div style={totalRowStyle}>
              <span style={totalLabelStyle}>Total Amount:</span>
              <span style={totalAmountStyle}>₹{(totalPrice || 0).toFixed(2)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={buttonSectionStyle}>
            <button style={cancelButtonStyle} onClick={handleCancel}>
              ❌ Cancel Order
            </button>
            <button style={confirmButtonStyle} onClick={handleConfirm}>
              ✅ Confirm & Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillConfirmationDialog;
