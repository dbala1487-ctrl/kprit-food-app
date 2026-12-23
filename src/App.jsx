import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
// Import required components from React Router
// Import all page components
import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./Nonveg.jsx";
import AboutUs from "./Aboutus.jsx";
import Cart from "./Cart.jsx";
import Register from "./Register.jsx";
import Login from "./login.jsx";



import { useSelector } from "react-redux";
// Import useSelector to access Redux store data
import "./App.css";
// Import CSS for styling

function Navbar() {
  // Create Navbar component
  const cartItems = useSelector((state) => state.cart);
  // Get cart items from Redux store
  const location = useLocation();
  let user = JSON.parse(localStorage.getItem("loggedInUser"));


  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }


  // Get the current page URL
  return (
    <header className="main-navbar">
      {/* Display website logo and name */}
      

      <Link to="/home" className="nav-logo">

        Fresh<span>Mart</span>
      </Link>

      <nav className="nav-menu">
        {/* Navigation menu */}

        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
        >
          Home
        </Link>

        <Link

          to="/veg"
          // Veg page navigation link

          className={location.pathname === "/veg" ? "active" : ""}
        >
          Veg
        </Link>

        <Link
          to="/nonveg"
          // Non-Veg page navigation link
          className={location.pathname === "/nonveg" ? "active" : ""}
        >
          Non-Veg
        </Link>

        <Link
          to="/aboutus"
          // About Us page navigation link
          className={location.pathname === "/aboutus" ? "active" : ""}
        >
          About Us
        </Link>

        <Link
          to="/cart"
          // Cart page navigation link and display cart item count
          className={location.pathname === "/cart" ? "active cart-link" : "cart-link"}
        >
          🛒 Cart ({cartItems.length})
        </Link>
        <Link to="/register">Register</Link>
      
        {user ? (
              <>
                <span>Welcome {user.email?.split('@')[0]}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <Link to="/login" className="nav-link">
              <span>Login</span>
            </Link>
            )}



      </nav>

    </header>
  );
}

function App() {
  // Main App component
  return (
    // Enable navigation between different pages
    <BrowserRouter>

      <Navbar />
      {/* Display the navigation bar */}
      

      <Routes>
        
      {/* Define routes for all application pages */}
        <Route path="/" element={<Home />} />
        {/* Display Home page */}
        <Route path="/home" element={<Home />} />
        {/* Display Veg page */}
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        {/* Display  nonVeg page */}
        <Route path="/aboutus" element={<AboutUs />} />
        {/* Display aboutus page */}
        <Route path="/cart" element={<Cart />} />
        {/* Display cart page */}
        <Route path="/register" element={<Register />} />
        {/* Display  register page */}
        <Route path="/login" element={<Login />} />
        {/* Display login page */}

        


      </Routes>

    </BrowserRouter>
  );
}

export default App;
<<<<<<< HEAD
// Export App component for use in main.jsx
=======
>>>>>>> 4529297efe0a61685bae3923157c4d13857a35e5
