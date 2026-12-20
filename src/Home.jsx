import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Home.css";

function Home() {

  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
  };

  const categories = [
    {
      name: "Fresh Vegetables",
      description: "Farm fresh vegetables for your family",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop",
      path: "/veg",
      button: "Explore Vegetables",
      className: "home-veg"
    },
    {
      name: "Fresh Non-Veg",
      description: "Quality meat, fish and seafood",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700&auto=format&fit=crop",
      path: "/nonveg",
      button: "Explore Non-Veg",
      className: "home-nonveg"
    }
  ];

  const popular = [
    {
      name: "Vegetables",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop",
      path: "/veg"
    },
    {
      name: "Chicken",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop",
      path: "/nonveg"
    },
    {
      name: "Fresh Fish",
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500&auto=format&fit=crop",
      path: "/nonveg"
    },
    {
      name: "Fresh Greens",
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop",
      path: "/veg"
    }
  ];

  const handleSearch = (e) => {

    e.preventDefault();

    const value = search.toLowerCase().trim();

    if (!value) return;

    if (
      ["chicken", "mutton", "fish", "prawns", "crab", "egg", "meat"].some(
        word => value.includes(word)
      )
    ) {
      goTo("/nonveg");
    } else {
      goTo("/veg");
    }
  };

  return (

    <div className="hm-page">

      {/* NAVBAR */}

      <header className="hm-navbar">

        <div className="hm-nav-inner">

          <Link to="/home" className="hm-logo">
            TagoreVeera's <span>Fresh Mart</span>
            <small>FRESHNESS YOU CAN TRUST</small>
          </Link>

          <div className="hm-location">
            <span>DELIVERING TO</span>
            <strong>Your Location</strong>
          </div>

          

        </div>

      </header>

      {/* HERO SECTION */}

      <section className="hm-hero">

        <div className="hm-hero-overlay"></div>

        <div className="hm-hero-content">

          <span className="hm-hero-label">
            YOUR DAILY FRESH MARKET
          </span>

          <h1>
            Fresh Food.
            <br />
            Healthy Life.
          </h1>

          <p>
            Discover farm-fresh vegetables and quality
            non-veg products. Everything you need,
            delivered right to your doorstep.
          </p>

          <div className="hm-hero-buttons">

            <button onClick={() => goTo("/veg")}>
              Start Shopping →
            </button>

            <button
              className="hm-outline-btn"
              onClick={() => goTo("/nonveg")}
            >
              Explore Non-Veg
            </button>

          </div>

          <div className="hm-trust">
            <span>✓ Fresh Products</span>
            <span>✓ Quality Assured</span>
            <span>✓ Easy Shopping</span>
          </div>

        </div>

      </section>

      {/* SEARCH SECTION */}

      <section className="hm-search-section">

        <div className="hm-search-content">

          <div>
            <span>WHAT ARE YOU LOOKING FOR?</span>
            <h2>Find your fresh favourites</h2>
          </div>

          <form className="hm-search" onSubmit={handleSearch}>

            <span className="hm-search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search vegetables, chicken, fish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="hm-clear"
                onClick={() => setSearch("")}
              >
                ✕
              </button>
            )}

            <button type="submit" className="hm-search-btn">
              Search
            </button>

          </form>

        </div>

      </section>

      {/* CATEGORY SECTION */}

      <section className="hm-category-section">

        <div className="hm-heading">
          <div>
            <span>SHOP BY CATEGORY</span>
            <h2>What would you like today?</h2>
            <p>Fresh products selected for your everyday needs.</p>
          </div>
        </div>

        <div className="hm-category-grid">

          {categories.map((item, index) => (

            <div
              className={`hm-category-card ${item.className}`}
              key={index}
            >

              <img src={item.image} alt={item.name} />

              <div className="hm-category-content">

                <span>FRESH COLLECTION</span>

                <h2>{item.name}</h2>

                <p>{item.description}</p>

                <button onClick={() => goTo(item.path)}>
                  {item.button} →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* OFFER BANNER */}

      <section className="hm-offer-section">

        <div className="hm-offer-content">

          <span>FRESH MART SPECIAL</span>

          <h2>
            Fresh Choices.
            <br />
            Better Prices.
          </h2>

          <p>
            Shop your daily essentials and enjoy
            great value on fresh products.
          </p>

          <button onClick={() => goTo("/veg")}>
            Shop Fresh Products →
          </button>

        </div>

        <div className="hm-offer-image">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop"
            alt="Fresh market vegetables"
          />

        </div>

      </section>

      {/* POPULAR PRODUCTS */}

      <section className="hm-popular-section">

        <div className="hm-heading">
          <div>
            <span>EXPLORE OUR STORE</span>
            <h2>Popular Categories</h2>
            <p>Discover fresh products from our store.</p>
          </div>
        </div>

        <div className="hm-popular-grid">

          {popular.map((item, index) => (

            <div
              className="hm-popular-card"
              key={index}
              onClick={() => goTo(item.path)}
            >

              <div className="hm-popular-image">
                <img src={item.image} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

              <span>Explore Now →</span>

            </div>

          ))}

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="hm-benefits">

        <div className="hm-heading">
          <span>WHY FRESH MART</span>
          <h2>Shopping Made Simple</h2>
        </div>

        <div className="hm-benefit-grid">

          <div className="hm-benefit">
            <div>🌱</div>
            <h3>Fresh Quality</h3>
            <p>Fresh products for your everyday meals.</p>
          </div>

          <div className="hm-benefit">
            <div>🚚</div>
            <h3>Home Delivery</h3>
            <p>Get your shopping delivered to your doorstep.</p>
          </div>

          <div className="hm-benefit">
            <div>💚</div>
            <h3>Quality First</h3>
            <p>We care about the quality of every product.</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="hm-footer">

        <div className="hm-footer-main">

          <div className="hm-footer-brand">
            <h2>TagoreVeera's <span>Fresh Mart</span></h2>
            <p>
              Your everyday destination for fresh
              vegetables and quality non-veg products.
            </p>
          </div>

          <div className="hm-footer-links">
            <h3>Quick Links</h3>
            <Link to="/home">Home</Link>
            <Link to="/veg">Vegetables</Link>
            <Link to="/nonveg">Non-Veg</Link>
            <Link to="/aboutus">About Us</Link>
          </div>

          <div className="hm-footer-links">
            <h3>Our Store</h3>
            <p>Fresh Vegetables</p>
            <p>Fresh Meat</p>
            <p>Fish & Seafood</p>
          </div>

        </div>

        <div className="hm-footer-bottom">
          © 2026 TagoreVeera's Fresh Mart. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;