const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Invoice = require("./models/Invoice");
const GR = require("./models/GR");
const PO = require("./models/po");
const PR = require("./models/PR");
const Vendor = require("./models/Vendor");
const Material = require("./models/Material");
const app = express();

app.use(cors());
app.use(express.json());

// ✅ MongoDB CONNECT FIRST
mongoose.connect("mongodb://127.0.0.1:27017/p2pDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

/* ---------------- ROUTES ---------------- */

app.get("/", (req, res) => {
  res.send("P2P System API Running");
});

/* ---------- TEMP DATA (OK for now) ---------- */

// Add Vendor (MongoDB)
app.post("/api/vendors/add", async (req, res) => {
  try {
    const vendor = new Vendor(req.body);
    await vendor.save();
    res.json(vendor);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Vendors (MongoDB)
app.get("/api/vendors", async (req, res) => {
  const vendors = await Vendor.find();
  res.json(vendors);
});

/* ---------- MATERIALS ---------- */

// Add Material (MongoDB)
app.post("/api/materials/add", async (req, res) => {
  try {
    const material = new Material(req.body);
    await material.save();
    res.json(material);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Materials (MongoDB)
app.get("/api/materials", async (req, res) => {
  const materials = await Material.find();
  res.json(materials);
});

/* ---------- PR ---------- */

// Add PR (MongoDB)
app.post("/api/pr/add", async (req, res) => {
  try {
    const pr = new PR(req.body);
    await pr.save();
    res.json(pr);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get PRs (MongoDB)
app.get("/api/pr", async (req, res) => {
  const prs = await PR.find();
  res.json(prs);
});

/* ---------- PO ---------- */

// Add PO (linked with PR)
app.post("/api/po/add", async (req, res) => {
  try {
    const po = new PO(req.body);
    await po.save();
    res.json(po);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get POs
app.get("/api/po", async (req, res) => {
  const pos = await PO.find();
  res.json(pos);
});

/* ---------- GR ---------- */

// Add GR
app.post("/api/gr/add", async (req, res) => {
  try {
    const gr = new GR(req.body);
    await gr.save();
    res.json(gr);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get GRs
app.get("/api/gr", async (req, res) => {
  const grs = await GR.find();
  res.json(grs);
});

/* ---------- INVOICE ---------- */

// Add Invoice
app.post("/api/invoice/add", async (req, res) => {
  try {
    const invoice = new Invoice(req.body);
    await invoice.save();
    res.json(invoice);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Invoices
app.get("/api/invoice", async (req, res) => {
  const invoices = await Invoice.find();
  res.json(invoices);
});

// Mark as Paid
app.post("/api/invoice/pay/:id", async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      { status: "Paid" },
      { new: true }
    );
    res.json(invoice);
  } catch (err) {
    res.status(500).json(err);
  }
});
/* ---------- START SERVER ---------- */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});