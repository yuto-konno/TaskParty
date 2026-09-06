import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ContrastProvider } from "./contexts/ContrastContext";
import "./index.css";
import Archive from "./pages/archive/index.jsx";

import App from "./App.jsx";
import YourParties from "./pages/parties/index.jsx";
import Manual from "./pages/manual/index.jsx"; //le0482
import Accessibility from "./pages/accessibility/index.jsx"; //le0482
import Home from "./pages/home/index.jsx";
import DemoModal from "./pages/demomodal/index.jsx";

import ActivityLayout from "./pages/party/detail/layout.jsx";
import ActivityDashboard from "./pages/party/detail/index.jsx";
import Member from "./pages/party/detail/member/index.jsx";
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
            <Route index element={<Home />} />
          </Route>

          <Route path="/archive" element={<Archive />} />

          <Route path="party">
            <Route index element={<YourParties />} />
            <Route
              path="create"
              element={<div>Create a party (coming soon)</div>}
            />
            <Route path="detail/:partyId" element={<ActivityLayout />}>
              <Route index element={<ActivityDashboard />} />
              <Route path="member" element={<Member />} />
              <Route
                path="setting"
                element={<div>Party Settings (coming soon)</div>}
              />
            </Route>
          </Route>

          <Route path="/manual" element={<Manual />} />

          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/demomodal" element={<DemoModal />} />
          {/* 404 */}
          <Route path="*" element={<Navigate to="/demo" replace />} />
        </Routes>
      </ContrastProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
