import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProductPage from "./components/ProductPage";
import CartPage from "./components/CartPage";
import "./styles/styles.css";


const App = () => {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <Login setPage={setPage} />}
      {page === "signup" && <Signup setPage={setPage} />}
      {page === "products" && <ProductPage setPage={setPage} />}
      {page === "cart" && <CartPage setPage={setPage} />}
    </>
  );
};

export default App;
