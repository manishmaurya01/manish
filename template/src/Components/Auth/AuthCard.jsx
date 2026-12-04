import React, { useState } from "react";
import { Login } from "../../Services/Auth/AuthApi";
import { useNavigate } from "react-router-dom";

function AuthCard() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const HandleSubmit = async (e) => {
    e.preventDefault();
    const data = await Login(mobileNumber, password);
    if (data.status === "success") {
      alert("Login successful");
      navigate("/dashboard"); // Redirect to the dashboard page
    } else {
      alert("Login failed");
    }
  };

  return (
    <div>
      <form autoComplete="off" onSubmit={HandleSubmit}>
        <label>Mobile Number</label>
        <input
          type="number"
          placeholder="Enter your Mobile Number"
          autoComplete="off"
          onChange={(e) => setMobileNumber(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          autoComplete="off"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default AuthCard;
