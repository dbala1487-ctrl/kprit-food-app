import React from "react";
import "./Aboutus.css";

function AboutUs() {

  const goTo = (path) => {
    window.location.href = path;
  };

  const features = [
    {
      icon: "🥬",
      title: "Fresh Vegetables",
      description: "Farm-fresh vegetables selected for your everyday cooking."
    },
    {
      icon: "🍗",
      title: "Quality Non-Veg",
      description: "Quality chicken, meat, fish and seafood products."
    },
    {
      icon: "🚚",
      title: "Home Delivery",
      description: "Convenient shopping delivered right to your doorstep."
    },
    {
      icon: "💚",
      title: "Customer First",
      description: "Your satisfaction and trust are our priority."
    }
  ];

  const products = [
    {
      title: "Fresh Vegetables",
      description: "Discover fresh vegetables and leafy greens.",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop",
      path: "/veg"
    },
    {
      title: "Fresh Non-Veg",
      description: "Explore quality chicken, meat, fish and seafood.",
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700&auto=format&fit=crop",
      path: "/nonveg"
    }
  ];

  return (
    <div className="about-page">

      {/* NAVBAR */}

      <nav className="about-navbar">

        <a href="/" className="about-logo">
          TagoreVeera's <span>Fresh Mart</span>
          <small>FRESHNESS YOU CAN TRUST</small>
        </a>

        <div className="about-nav-links">
          <a href="/">Home</a>
          <a href="/veg">Vegetables</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        <button onClick={() => goTo("/veg")}>
          Shop Now
        </button>

      </nav>

      {/* HERO SECTION */}

      <section className="about-hero">

        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">

          <span>WELCOME TO TAGOREVEERA'S FRESH MART</span>

          <h1>
            Fresh Food.
            <br />
            Healthy Living.
          </h1>

          <p>
            Bringing freshness and quality closer to your home.
            Discover a better way to shop for your everyday essentials.
          </p>

          <button onClick={() => goTo("/veg")}>
            Explore Our Store →
          </button>

        </div>

      </section>

      {/* ABOUT INTRODUCTION */}

      <section className="about-intro">

        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&auto=format&fit=crop"
            alt="Fresh vegetables in a grocery market"
          />
        </div>

        <div className="about-intro-content">

          <span>WHO WE ARE</span>

          <h2>Your Everyday Partner for Freshness</h2>

          <p>
            Welcome to TagoreVeera's Fresh Mart, your destination for fresh
            vegetables and quality non-vegetarian products.
          </p>

          <p>
            We believe that good food makes a better life.
            That's why we aim to make everyday grocery shopping
            simple, convenient and enjoyable.
          </p>

          <p>
            From fresh vegetables to quality meat and seafood,
            TagoreVeera's Fresh Mart brings your everyday shopping needs together
            in one convenient place.
          </p>

          <button onClick={() => goTo("/veg")}>
            Start Shopping →
          </button>

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="about-mission">

        <div className="about-mission-card">

          <div className="about-mission-icon">🎯</div>

          <h2>Our Mission</h2>

          <p>
            To make fresh and quality grocery shopping
            accessible, convenient and enjoyable for every family.
          </p>

        </div>

        <div className="about-mission-card">

          <div className="about-mission-icon">🌱</div>

          <h2>Our Vision</h2>

          <p>
            To become a trusted everyday shopping destination
            where customers can find freshness and quality.
          </p>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="about-features">

        <div className="about-heading">

          <span>WHY TAGOREVEERA'S FRESH MART</span>

          <h2>Why Choose Us?</h2>

          <p>
            Making your grocery shopping experience better every day.
          </p>

        </div>

        <div className="about-feature-grid">

          {features.map((item, index) => (

            <div className="about-feature-card" key={index}>

              <div className="about-feature-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* OUR PRODUCTS */}

      <section className="about-services">

        <div className="about-heading">

          <span>WHAT WE OFFER</span>

          <h2>Explore Our Products</h2>

          <p>
            Everything you need for your everyday kitchen.
          </p>

        </div>

        <div className="about-service-grid">

          {products.map((item, index) => (

            <div className="about-service-card" key={index}>

              <div className="about-service-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="about-service-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <button onClick={() => goTo(item.path)}>
                  Explore Now →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* QUALITY SECTION */}

      <section className="about-quality">

        <div className="about-quality-content">

          <span>OUR PROMISE</span>

          <h2>
            Freshness You Can Trust.
            Quality You Deserve.
          </h2>

          <p>
            We are committed to bringing you a convenient
            shopping experience with products selected
            for your everyday needs.
          </p>

          <button onClick={() => goTo("/veg")}>
            Shop With TagoreVeera's Fresh Mart →
          </button>

        </div>

      </section>

      {/* CONTACT CTA */}

      <section className="about-contact">

        <h2>Thank You for Choosing TagoreVeera's Fresh Mart!</h2>

        <p>
          Your everyday freshness starts here.
          Explore our store and make shopping simple.
        </p>

        <button onClick={() => goTo("/")}>
          Back to Home →
        </button>

      </section>

      {/* FOOTER */}

      <footer className="about-footer">

        <div className="about-footer-main">

          <div>
            <h2>TagoreVeera's <span>Fresh Mart</span></h2>

            <p>
              Fresh vegetables and quality non-veg products
              for your everyday needs.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/veg">Vegetables</a>
            <a href="/nonveg">Non-Veg</a>
            <a href="/about">About Us</a>
          </div>

          <div>
            <h3>Our Products</h3>
            <p>Fresh Vegetables</p>
            <p>Fresh Chicken</p>
            <p>Fish & Seafood</p>
          </div>

        </div>

        <div className="about-footer-bottom">
          © 2026 TagoreVeera's Fresh Mart. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

export default AboutUs;
