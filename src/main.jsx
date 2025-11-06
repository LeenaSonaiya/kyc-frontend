import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import Login from "./pages/auth/Login";
import ProtectedRoute from "./Components/ProtechtedRoute";
import { PublicRoute } from "./Components/PublicRoute";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/user/Dashboard";
import KYCDetails from "./pages/user/kyc/KYCDetails";
import CreateKYC from "./pages/user/kyc/CreateKYC";
import Seller from "./pages/admin/Seller";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DashboardRedirect from "./pages/CommonDashboard";
import { CreateSeller } from "./pages/admin/CreateSeller";
import { ToastContainer } from "react-toastify";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* user routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute >
              <DashboardRedirect />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute role="seller">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/kyc/create"
          element={
            <ProtectedRoute role="seller">
              <CreateKYC />
            </ProtectedRoute>
          }
        />
        <Route
          path="/kyc/status"
          element={
            <ProtectedRoute role="seller">
              <KYCDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/create-seller"
          element={
            <ProtectedRoute role="admin">
              <CreateSeller />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/sellers"
          element={
            <ProtectedRoute role="admin">
              <Seller />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<div>404 Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
    <ToastContainer />
  </Provider>
);
