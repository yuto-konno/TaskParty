import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ContrastProvider } from "./contexts/ContrastContext";
import "./index.css";

import App from "./App.jsx";
import YourParties from "./pages/parties/index.jsx";
import PartyDetail from "./pages/party/detail/index.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ContrastProvider>
        <Routes>
          {/* Root — original App (API test page), untouched */}
          <Route path='/demo' element={<App />} />

          {/* ── Parties ── */}
          <Route path='/parties' element={<YourParties />} />
          <Route path='/party/detail/:partyId' element={<PartyDetail />} />

          {/* Placeholder routes — replace with real pages as built */}
          <Route
            path='/parties/create'
            element={<div>Create a party (coming soon)</div>}
          />
          <Route
            path='/parties/join'
            element={<div>Join a party (coming soon)</div>}
          />
          <Route path='/activity' element={<div>Activity (coming soon)</div>} />
          <Route path='/manual' element={<div>Manual (coming soon)</div>} />
          <Route path='/setting' element={<div>Setting (coming soon)</div>} />
          <Route path='/archive' element={<div>Archive (coming soon)</div>} />

          {/* 404 fallback */}
          <Route path='*' element={<Navigate to='/parties' replace />} />
        </Routes>
      </ContrastProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
