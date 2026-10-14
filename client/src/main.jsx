import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ContrastProvider } from "./contexts/ContrastContext";
import "./index.css";
import Archive from "./pages/archive/index.jsx";

import YourParties from "./pages/party/index.jsx";
import Manual from "./pages/manual/index.jsx";
import Accessibility from "./pages/accessibility/index.jsx";
import Home from "./pages/home/index.jsx";
import CreateParty from "./pages/party/create/index.jsx";

import ActivityLayout from "./pages/party/detail/layout.jsx";
import ActivityDashboard from "./pages/party/detail/index.jsx";
import Member from "./pages/party/detail/member/index.jsx";
import PartySetting from "./pages/party/setting/index.jsx";
import { LargerTextProvider } from "./contexts/LargerTextContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}
    >
      <LargerTextProvider>
        <ContrastProvider>
          <Routes>
            <Route path="/">
              <Route
                index
                element={
                  <PublicRoute>
                    <Home />
                  </PublicRoute>
                }
              />
            </Route>

            <Route
              path="/archive"
              element={
                <ProtectedRoute>
                  <Archive />
                </ProtectedRoute>
              }
            />

            <Route path="party">
              <Route
                index
                element={
                  <ProtectedRoute>
                    <YourParties />
                  </ProtectedRoute>
                }
              />
              <Route
                path="create"
                element={
                  <ProtectedRoute>
                    <CreateParty />
                  </ProtectedRoute>
                }
              />
              <Route
                path="detail/:partyId"
                element={
                  <ProtectedRoute>
                    <ActivityLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<ActivityDashboard />} />
                <Route path="member" element={<Member />} />
                <Route path="setting" element={<PartySetting />} />
              </Route>
            </Route>

            <Route path="/manual" element={<Manual />} />

            <Route
              path="/accessibility"
              element={
                <ProtectedRoute>
                  <Accessibility />
                </ProtectedRoute>
              }
            />
            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ContrastProvider>
      </LargerTextProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
