import React, { useState } from "react";
import "../styles/login.css";

const Login = ({ setPage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", email);
      alert("Login successful!");
      setPage("products");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="container">
      <h1>Smart Cart</h1>

      <form onSubmit={handleLogin}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password" value={password}
               onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Login</button>

        <p onClick={() => setPage("signup")} style={{ cursor: "pointer" }}>
          Create a new account?
        </p>
      </form>
    </div>
  );
};

export default Login;
