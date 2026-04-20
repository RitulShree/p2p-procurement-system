import React, { useState, useEffect } from 'react';
import axios from 'axios';

function GRPage() {
  const [pos, setPOs] = useState([]);
  const [grs, setGRs] = useState([]);

  const [form, setForm] = useState({
    poId: '',
    material: '',
    quantity: '',
    vendor: ''
  });

  const fetchPOs = async () => {
    const res = await axios.get('http://localhost:5000/api/po');
    setPOs(res.data);
  };

  const fetchGRs = async () => {
    const res = await axios.get('http://localhost:5000/api/gr');
    setGRs(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/gr/add', form);

    setForm({
      poId: '',
      material: '',
      quantity: '',
      vendor: ''
    });

    fetchGRs();
  };

  useEffect(() => {
    fetchPOs();
    fetchGRs();
  }, []);

  return (
    <div className="card">
      <h2>Goods Receipt (GR)</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={form.poId}
          onChange={e => {
            const selected = pos.find(p => p._id === e.target.value);

            if (!selected) return;

            setForm({
              poId: selected._id,
              material: selected.material,
              quantity: selected.quantity,
              vendor: selected.vendor
            });
          }}
        >
          <option value="">Select PO</option>
          {pos.map((po) => (
            <option key={po._id} value={po._id}>
              {po.material} | Qty: {po.quantity} | {po.vendor}
            </option>
          ))}
        </select>

        <button type="submit">Confirm Receipt</button>
      </form>

      <h3>GR List</h3>
      <ul>
        {grs.map((gr) => (
          <li key={gr._id}>
            {gr.material} | Qty: {gr.quantity} | Vendor: {gr.vendor}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GRPage;