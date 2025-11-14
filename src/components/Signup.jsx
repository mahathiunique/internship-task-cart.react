import React, { useState } from "react";
import { validatePassword } from "../utils";
import "../styles/login.css";

const Signup = ({ setPage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const handleSignup = (e) => {
    e.preventDefault();

    if (!validatePassword(password)) {
      alert("Password must be strong.");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match.");
      return;
    }

    if (users.some(u => u.email === email)) {
      alert("Email already exists!");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    setPage("login");
  };

  return (
    <div className="container">
      <h1>Smart Cart</h1>

      <form onSubmit={handleSignup}>
        <h2>Sign Up</h2>

        <input type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />

        <input type="password" placeholder="Confirm Password" value={confirm}
               onChange={(e) => setConfirm(e.target.value)} required />

        <button type="submit">Sign Up</button>

        <p onClick={() => setPage("login")} style={{ cursor: "pointer" }}>
          Already have an account?
        </p>
      </form>
    </div>
  );
};

export default Signup;
