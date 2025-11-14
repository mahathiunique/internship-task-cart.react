import React, { useEffect, useState } from "react";
import { products } from "../data";
import "../styles/styles.css";

const ProductPage = ({ setPage }) => {
  const [userEmail, setUserEmail] = useState("");
  const [filtered, setFiltered] = useState(products);
  const [selected, setSelected] = useState([]);

  const [filters, setFilters] = useState({
    cost: "all",
    category: "all",
    stock: "all"
  });

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setPage("login");
    } else {
      setUserEmail(user);
    }
  }, []);

  useEffect(() => {
    filterProducts();
  }, [filters]);

  const filterProducts = () => {
    let result = products.filter(p => {
      let matchCost = true, matchCat = true, matchStock = true;

      if (filters.cost === "low") matchCost = p.cost < 100;
      else if (filters.cost === "mid") matchCost = p.cost >= 100 && p.cost <= 500;
      else if (filters.cost === "high") matchCost = p.cost > 500;

      if (filters.category !== "all") matchCat = p.category === filters.category;

      if (filters.stock === "in") matchStock = p.stock > 0;
      else if (filters.stock === "out") matchStock = p.stock === 0;

      return matchCost && matchCat && matchStock;
    });

    setFiltered(result);
  };

  const goToCart = () => {
    if (selected.length === 0) {
      alert("No products chosen!");
      return;
    }
    localStorage.setItem("cart", JSON.stringify(selected));
    setPage("cart");
  };

  return (
    <div>
      <div className="user-info">
        Logged in as: {userEmail}
        <button onClick={() => { 
          localStorage.removeItem("currentUser"); 
          setPage("login");
        }}>Logout</button>
      </div>

      <h1>🛒 Product Selection</h1>

      {/* FILTERS */}
      <div className="filters">
        <select onChange={(e) => setFilters({...filters, cost: e.target.value})}>
          <option value="all">All</option>
          <option value="low">Below ₹100</option>
          <option value="mid">₹100 - ₹500</option>
          <option value="high">Above ₹500</option>
        </select>

        <select onChange={(e) => setFilters({...filters, category: e.target.value})}>
          <option value="all">All</option>
          <option value="Dairy">Dairy</option>
          <option value="Cosmetics">Cosmetics</option>
          <option value="Electronics">Electronics</option>
        </select>

        <select onChange={(e) => setFilters({...filters, stock: e.target.value})}>
          <option value="all">All</option>
          <option value="in">In Stock</option>
          <option value="out">Sold Out</option>
        </select>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>Select</th>
            <th>Category</th>
            <th>Name</th>
            <th>Cost</th>
            <th>Stock</th>
            <th>Qty</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(item => (
            <tr key={item.id}>
              <td>
                <input type="checkbox"
                       disabled={item.stock === 0}
                       onChange={(e) => {
                         const qty = parseInt(document.getElementById(`q${item.id}`).value);
                         if (qty <= 0) {
                           alert("Enter valid quantity.");
                           e.target.checked = false;
                           return;
                         }
                         setSelected(prev => [...prev, {
                           ...item,
                           quantity: qty,
                           total: qty * item.cost
                         }]);
                       }} />
              </td>

              <td>{item.category}</td>
              <td>{item.name}</td>
              <td>{item.cost}</td>

              <td style={{ color: item.stock === 0 ? "red" : "green" }}>
                {item.stock === 0 ? "Sold Out" : item.stock}
              </td>

              <td>
                <input type="number"
                       id={`q${item.id}`}
                       min="0"
                       max={item.stock}
                       defaultValue="0"
                       disabled={item.stock === 0} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={goToCart}>Go to Cart</button>
    </div>
  );
};

export default ProductPage;
