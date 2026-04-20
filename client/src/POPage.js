import React, { useState, useEffect } from 'react';
import axios from 'axios';

function POPage() {
  const [prs, setPRs] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [pos, setPOs] = useState([]);

  const [form, setForm] = useState({
    prId: '',
    material: '',
    quantity: '',
    vendor: ''
  });

  // Fetch PRs
  const fetchPRs = async () => {
    const res = await axios.get('http://localhost:5000/api/pr');
    setPRs(res.data);
  };

  // Fetch Vendors
  const fetchVendors = async () => {
    const res = await axios.get('http://localhost:5000/api/vendors');
    setVendors(res.data);
  };

  // Fetch POs
  const fetchPOs = async () => {
    const res = await axios.get('http://localhost:5000/api/po');
    setPOs(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/po/add', form);

    // reset form
    setForm({
      prId: '',
      material: '',
      quantity: '',
      vendor: ''
    });

    fetchPOs();
  };

  useEffect(() => {
    fetchPRs();
    fetchVendors();
    fetchPOs();
  }, []);

  return (
    <div className="card">
      <h2>Purchase Order (PO)</h2>

      <form onSubmit={handleSubmit}>

        {/* Select PR */}
        <select
          value={form.prId}
          onChange={e => {
            const selected = prs.find(p => p._id === e.target.value);

            if (!selected) return;

            setForm({
              prId: selected._id,
              material: selected.material,
              quantity: selected.quantity,
              vendor: form.vendor
            });
          }}
        >
          <option value="">Select PR</option>
          {prs.map((p) => (
            <option key={p._id} value={p._id}>
              {p.material} (Qty: {p.quantity})
            </option>
          ))}
        </select>

        {/* Select Vendor */}
        <select
          value={form.vendor}
          onChange={e => setForm({ ...form, vendor: e.target.value })}
        >
          <option value="">Select Vendor</option>
          {vendors.map((v) => (
            <option key={v._id} value={v.name}>
              {v.name}
            </option>
          ))}
        </select>

        <button type="submit">Create PO</button>
      </form>

      <h3>PO List</h3>
      <ul>
        {pos.map((po) => (
          <li key={po._id}>
            {po.material} | Qty: {po.quantity} | Vendor: {po.vendor}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default POPage;