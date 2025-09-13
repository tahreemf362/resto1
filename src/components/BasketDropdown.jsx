import React from 'react';
import './BasketDropdown.css';
import './BasketDropdown.mobile.css';
import './BasketDropdown.desktop.css';

import DeliveryForm from './DeliveryForm';
import { useAppState, useAppDispatch } from '../context/AppContext';



export default function BasketDropdown({ open, onClose }) {
  const { cart, deliveryType, orders } = useAppState();
  const dispatch = useAppDispatch();

  const handleDeliveryTypeChange = (e) => {
    dispatch({ type: 'SET_DELIVERY_TYPE', payload: e.target.value });
  };


  const handleDeliverySubmit = (form) => {
    const order = {
      type: 'delivery',
      items: cart,
      details: form,
      status: 'Preparing',
      createdAt: new Date().toLocaleString(),
    };
    dispatch({ type: 'ADD_ORDER', payload: order });
    alert('Delivery order placed!');
    dispatch({ type: 'CLEAR_CART' });
  };

  const handlePickupOrder = () => {
    const order = {
      type: 'pickup',
      items: cart,
      status: 'Preparing',
      createdAt: new Date().toLocaleString(),
    };
    dispatch({ type: 'ADD_ORDER', payload: order });
    alert('Pickup order placed!');
    dispatch({ type: 'CLEAR_CART' });
  };

  if (!open) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 60,
        left: 'auto',
        right: 0,
        zIndex: 100,
        background: '#fff',
        border: '1px solid #eee',
        borderRadius: 12,
        minWidth: 260,
        maxWidth: 340,
        width: '100%',
        boxSizing: 'border-box',
        boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
        padding: 12,
        margin: 0,
      }}
      className="basket-dropdown-responsive basket-dropdown-desktop"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Basket</span>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>&times;</button>
      </div>

      {/* Delivery/Pickup Option */}
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 16 }}>
          <input
            type="radio"
            name="deliveryType"
            value="pickup"
            checked={deliveryType === 'pickup'}
            onChange={handleDeliveryTypeChange}
          />{' '}
          Pickup
        </label>
        <label>
          <input
            type="radio"
            name="deliveryType"
            value="delivery"
            checked={deliveryType === 'delivery'}
            onChange={handleDeliveryTypeChange}
          />{' '}
          Delivery
        </label>
      </div>

      {cart.length === 0 ? (
        <div style={{ color: '#888', textAlign: 'center', padding: 16 }}>Basket is empty</div>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, width: '100%' }}>
            {cart.map((item, idx) => (
              <li
                key={idx}
                className="basket-dropdown-item-responsive"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                  width: '100%',
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontWeight: 500,
                    fontSize: 15,
                    wordBreak: 'break-word',
                    maxWidth: '100%',
                    flex: '1 1 100%',
                  }}
                >
                  {item.title}
                </span>
                <button
                  onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: idx })}
                  className="basket-dropdown-delete-btn"
                  style={{
                    background: '#ff1744',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    padding: '8px 18px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: 15,
                    marginTop: 6,
                    minWidth: 70,
                    maxWidth: 120,
                    width: 'auto',
                    display: 'block',
                    alignSelf: 'flex-start',
                  }}
                  aria-label="Remove"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
          {deliveryType === 'delivery' && (
            <DeliveryForm onSubmit={handleDeliverySubmit} />
          )}
          {deliveryType === 'pickup' && (
            <button
              onClick={handlePickupOrder}
              style={{ background: '#FFD600', color: '#000', fontWeight: 700, border: 'none', borderRadius: 6, padding: 10, marginTop: 8, width: '100%' }}
            >
              Place Pickup Order
            </button>
          )}

          {/* Show recent orders */}
          {orders.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Recent Orders:</div>
              <ul style={{ maxHeight: 120, overflowY: 'auto', fontSize: 13, padding: 0, margin: 0 }}>
                {orders.slice(-3).reverse().map((order, i) => (
                  <li key={i} style={{ marginBottom: 4, listStyle: 'none', background: '#f5f5f5', borderRadius: 6, padding: 6 }}>
                    <div><b>Type:</b> {order.type}</div>
                    <div><b>Status:</b> {order.status}</div>
                    <div><b>Time:</b> {order.createdAt}</div>
                    <div><b>Items:</b> {order.items.map(it => it.title).join(', ')}</div>
                    {order.type === 'delivery' && order.details && (
                      <div><b>To:</b> {order.details.name}, {order.details.address}</div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
