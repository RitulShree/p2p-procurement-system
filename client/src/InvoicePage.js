import React, { useState, useEffect } from 'react';
import axios from 'axios';

function InvoicePage() {
  const [grs, setGRs] = useState([]);
  const [invoices, setInvoices] = useState([]);

  const [form, setForm] = useState({
    grId: '',
    material: '',
    quantity: '',
    vendor: ''
  });

  const fetchGRs = async () => {
    const res = await axios.get('http://localhost:5000/api/gr');
    setGRs(res.data);
  };

  const fetchInvoices = async () => {
    const res = await axios.get('http://localhost:5000/api/invoice');
    setInvoices(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/invoice/add', form);

    setForm({
      grId: '',
      material: '',
      quantity: '',
      vendor: ''
    });

    fetchInvoices();
  };

  const markPaid = async (id) => {
    await axios.post(`http://localhost:5000/api/invoice/pay/${id}`);
    fetchInvoices();
  };

  useEffect(() => {
    fetchGRs();
    fetchInvoices();
  }, []);

  return (
    <div className="card">
      <h2>Invoice & Payment</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={form.grId}
          onChange={e => {
            const selected = grs.find(g => g._id === e.target.value);

            if (!selected) return;

            setForm({
              grId: selected._id,
              material: selected.material,
              quantity: selected.quantity,
              vendor: selected.vendor
            });
          }}
        >
          <option value="">Select GR</option>
          {grs.map((gr) => (
            <option key={gr._id} value={gr._id}>
              {gr.material} | Qty: {gr.quantity} | {gr.vendor}
            </option>
          ))}
        </select>

        <button type="submit">Generate Invoice</button>
      </form>

      <h3>Invoices</h3>
      <ul>
        {invoices.map((inv) => (
          <li key={inv._id}>
            {inv.material} | Qty: {inv.quantity} | {inv.vendor} | Status: {inv.status}
            {inv.status === "Pending" && (
              <button onClick={() => markPaid(inv._id)}>Mark Paid</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InvoicePage;