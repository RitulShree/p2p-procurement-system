import React, { useState } from 'react';
import VendorPage from './VendorPage';
import MaterialPage from './MaterialPage';
import PRPage from './PRPage';
import POPage from './POPage';
import GRPage from './GRPage';
import InvoicePage from './InvoicePage';

function App() {
  const [active, setActive] = useState("vendors");

  const renderPage = () => {
    switch (active) {
      case "vendors": return <VendorPage />;
      case "materials": return <MaterialPage />;
      case "pr": return <PRPage />;
      case "po": return <POPage />;
      case "gr": return <GRPage />;
      case "invoice": return <InvoicePage />;
      default: return <VendorPage />;
    }
  };

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>P2P System</h2>

        <button 
          className={active === "vendors" ? "active" : ""}
          onClick={() => setActive("vendors")}
        >👤 Vendors</button>

        <button 
          className={active === "materials" ? "active" : ""}
          onClick={() => setActive("materials")}
        >📦 Materials</button>

        <button 
          className={active === "pr" ? "active" : ""}
          onClick={() => setActive("pr")}
        >📝 PR</button>

        <button 
          className={active === "po" ? "active" : ""}
          onClick={() => setActive("po")}
        >🛒 PO</button>

        <button 
          className={active === "gr" ? "active" : ""}
          onClick={() => setActive("gr")}
        >📥 GR</button>

        <button 
          className={active === "invoice" ? "active" : ""}
          onClick={() => setActive("invoice")}
        >💰 Invoice</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        {renderPage()}
      </div>

    </div>
  );
}

export default App;