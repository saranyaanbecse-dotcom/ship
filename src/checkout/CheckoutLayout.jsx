import { Outlet, NavLink } from "react-router-dom";

export default function CheckoutLayout() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout Process</h2>

      {/* Progress Indicator */}
      <div style={{ marginBottom: 20 }}>
        <NavLink to="shipping">Step 1: Shipping</NavLink> {" > "}
        <NavLink to="payment">Step 2: Payment</NavLink> {" > "}
        <NavLink to="review">Step 3: Review</NavLink>
      </div>

      {/* Renders the current step */}
      <Outlet />
    </div>
  );
}
