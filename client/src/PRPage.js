import React, { useState, useEffect } from 'react';
import axios from 'axios';

function PRPage() {
  const [materials, setMaterials] = useState([]);
  const [prs, setPRs] = useState([]);
  const [form, setForm] = useState({ material: '', quantity: '' });

  // Fetch materials
  const fetchMaterials = async () => {
    const res = await axios.get('http://localhost:5000/api/materials');
    setMaterials(res.data);
  };

  // Fetch PRs
  const fetchPRs = async () => {
    const res = await axios.get('http://localhost:5000/api/pr');
    setPRs(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/pr/add', form);
    setForm({ material: '', quantity: '' });
    fetchPRs();
  };

  useEffect(() => {
    fetchMaterials();
    fetchPRs();
  }, []);

  return (
    <div className="card">
      <h2>Purchase Requisition (PR)</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={form.material}
          onChange={e => setForm({ ...form, material: e.target.value })}
        >
          <option value="">Select Material</option>
          {materials.map((m, index) => (
            <option key={index} value={m.name}>
              {m.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Quantity"
          value={form.quantity}
          onChange={e => setForm({ ...form, quantity: e.target.value })}
        />

        <button type="submit">Create PR</button>
      </form>

      <h3>PR List</h3>
      <ul>
        {prs.map((p, index) => (
          <li key={index}>
            Material: {p.material} | Qty: {p.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PRPage;