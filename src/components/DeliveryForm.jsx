import React, { useState } from 'react';

export default function DeliveryForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    instructions: ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        required
        style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
      />
      <input
        name="address"
        value={form.address}
        onChange={handleChange}
        placeholder="Delivery Address"
        required
        style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
      />
      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        required
        style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
      />
      <textarea
        name="instructions"
        value={form.instructions}
        onChange={handleChange}
        placeholder="Special Instructions (optional)"
        style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
      />
      <button type="submit" style={{ background: '#FFD600', color: '#000', fontWeight: 700, border: 'none', borderRadius: 6, padding: 10, marginTop: 8 }}>
        Place Delivery Order
      </button>
    </form>
  );
}
