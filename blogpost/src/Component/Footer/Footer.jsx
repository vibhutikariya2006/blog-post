import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">

          <div className="footer-logo">
            <span className="footer-logo-icon">B</span>
            <span>BlogSpace</span>
          </div>

          <p>
            Discover interesting stories, useful insights,
            and inspiring ideas from around the world.
          </p>

          <div className="social-links">
            <a href="#instagram">Instagram</a>
            <a href="#twitter">Twitter</a>
            <a href="#linkedin">LinkedIn</a>
          </div>

        </div>


        {/* Explore */}
        <div className="footer-column">

          <h3>Explore</h3>

          <a href="#home">Home</a>
          <a href="#blogs">All Blogs</a>
          <a href="#categories">Categories</a>
          <a href="#popular">Popular Posts</a>

        </div>


        {/* Company */}
        <div className="footer-column">

          <h3>Company</h3>

          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>

        </div>


        {/* Newsletter */}
        <div className="footer-newsletter">

          <h3>Stay Updated</h3>

          <p>
            Subscribe to our newsletter and never
            miss our latest stories.
          </p>

          <div className="newsletter-box">

            <input
              type="email"
              placeholder="Your email address"
            />

            <button>
              Subscribe
            </button>

          </div>

        </div>

      </div>


      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © 2026 BlogSpace. All rights reserved.
        </p>

        <p>
          Made with ❤️ for readers
        </p>

      </div>

    </footer>
  );
};

export default Footer;