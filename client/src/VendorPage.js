import React, { useState, useEffect } from 'react';
import axios from 'axios';

function VendorPage() {
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({ name: '', gst: '', contact: '' });

  const fetchVendors = async () => {
    const res = await axios.get('http://localhost:5000/api/vendors');
    setVendors(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/vendors/add', form);
    setForm({ name: '', gst: '', contact: '' });
    fetchVendors();
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  return (
    <div className="card">
      <h2>Vendor Management</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />

        <input placeholder="GST" value={form.gst}
          onChange={e => setForm({ ...form, gst: e.target.value })} />

        <input placeholder="Contact" value={form.contact}
          onChange={e => setForm({ ...form, contact: e.target.value })} />

        <button type="submit">Add Vendor</button>
      </form>

      <h3>Vendor List</h3>
      <ul>
        {vendors.map((v, index) => (
          <li key={index}>
            {v.name} | {v.gst} | {v.contact}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VendorPage;