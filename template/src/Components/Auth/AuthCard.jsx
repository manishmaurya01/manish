import React from "react";

function AuthCard() {
  return (
    <div>
      <form>
        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" placeholder="Enter your password" />

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default AuthCard;
