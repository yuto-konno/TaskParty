import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ContrastProvider } from "./contexts/ContrastContext";
import "./index.css";

import App from "./App.jsx";
import YourParties from "./pages/parties/index.jsx";
import PartyDetail from "./pages/party/detail/index.jsx";
import ActivityLayout from "./pages/party/activity/index.jsx";
import ActivityDashboard from "./pages/party/activity/Dashboard/Dashboard.jsx";
import Member from "./pages/party/activity/Member/Member.jsx";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}
    >
      <ContrastProvider>
        <Routes>
          <Route path="/demo" element={<App />} />

          <Route path="home">
            <Route index element={<div>Sign in / Sign up (coming soon)</div>} />
          </Route>

          <Route path="/archive" element={<div>Archive (coming soon)</div>} />

          <Route path="party">
            <Route index element={<YourParties />} />
            <Route
              path="create"
              element={<div>Create a party (coming soon)</div>}
            />
            <Route path="detail/:partyId" element={<PartyDetail />} />
            <Route
              path="detail/:partyId/member"
              element={<div>Member (coming soon)</div>}
            />
            <Route
              path="detail/:partyId/setting"
              element={<div>Party Settings (coming soon)</div>}
            />
          </Route>
          <Route path="activity/:partyId" element={<ActivityLayout />}>
            <Route index element={<ActivityDashboard />} />
            <Route path="member" element={<Member />} />
          </Route>
          <Route path="/manual" element={<div>Manual (coming soon)</div>} />
          <Route
            path="/accessibility"
            element={<div>Accessibility Settings (coming soon)</div>}
          />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/demo" replace />} />
        </Routes>
      </ContrastProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
