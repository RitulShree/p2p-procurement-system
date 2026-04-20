import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MaterialPage() {
  const [materials, setMaterials] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', quantity: '' });

  const fetchMaterials = async () => {
    const res = await axios.get('http://localhost:5000/api/materials');
    setMaterials(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/materials/add', form);
    setForm({ name: '', price: '', quantity: '' });
    fetchMaterials();
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  return (
    <div className="card">
      <h2>Material Management</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Material Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Price"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })} />

        <input placeholder="Quantity"
          value={form.quantity}
          onChange={e => setForm({ ...form, quantity: e.target.value })} />

        <button type="submit">Add Material</button>
      </form>

      <h3>Material List</h3>
      <ul>
        {materials.map((m, index) => (
          <li key={index}>
            {m.name} | ₹{m.price} | Qty: {m.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MaterialPage;