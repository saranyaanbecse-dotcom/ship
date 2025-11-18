import { Routes, Route, Navigate } from "react-router-dom";
import CheckoutLayout from "./checkout/CheckoutLayout";
import ShippingForm from "./checkout/ShippingForm";

export default function App() {
  return (
    <Routes>
      {/* Fix: Handle "/" */}
      <Route path="/" element={<Navigate to="/shipping" />} />

      {/* Actual usable routes */}
      <Route path="/shipping" element={<ShippingForm />} />
      <Route path="/checkout" element={<CheckoutLayout />} />

      {/* Catch-all fallback for unknown URLs */}
      <Route path="*" element={<Navigate to="/shipping" />} />
    </Routes>
  );
}
