import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="navbar-logo">
          <span className="logo-icon">B</span>
          <span className="logo-text">BlogSpace</span>
        </div>

        {/* Navigation */}
        <nav className="navbar-links">
          <a href="#home" className="active">
            Home
          </a>

          <a href="#blogs">
            Blogs
          </a>

          <a href="#categories">
            Categories
          </a>

          <a href="#about">
            About
          </a>
        </nav>

        {/* Right Side */}
        <div className="navbar-actions">

          <button className="search-btn">
            🔍
          </button>

            <button onClick={()=>{
        navigate("/add") 
      }} className="subscribe-btn">
        Add Blog
      </button>

        </div>

      </div>
    </header>
  );
};

export default Navbar;