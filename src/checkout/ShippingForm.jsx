import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ShippingForm() {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");

  const handleContinue = () => {
    if (address.trim() === "") {
      alert("Enter your shipping address");
      return;
    }
    navigate("../payment");
  };

  return (
    <div>
      <h3>Shipping Information</h3>
      <input
        type="text"
        placeholder="Enter address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <br /><br />
      <button onClick={handleContinue}>Continue to Payment</button>
    </div>
  );
}
