import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";

import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./Nonveg.jsx";
import AboutUs from "./Aboutus.jsx";
import Cart from "./Cart.jsx";

import { useSelector } from "react-redux";
import "./App.css";

function Navbar() {
  const cartItems = useSelector((state) => state.cart);
  const location = useLocation();

  return (
    <header className="main-navbar">

      <Link to="/home" className="nav-logo">
        Fresh<span>Mart</span>
      </Link>

      <nav className="nav-menu">

        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/veg"
          className={location.pathname === "/veg" ? "active" : ""}
        >
          Veg
        </Link>

        <Link
          to="/nonveg"
          className={location.pathname === "/nonveg" ? "active" : ""}
        >
          Non-Veg
        </Link>

        <Link
          to="/aboutus"
          className={location.pathname === "/aboutus" ? "active" : ""}
        >
          About Us
        </Link>

        <Link
          to="/cart"
          className={location.pathname === "/cart" ? "active cart-link" : "cart-link"}
        >
          🛒 Cart ({cartItems.length})
        </Link>

      </nav>

    </header>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
