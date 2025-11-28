import React from "react";
import "./Header.css";

export default function Header() {
  const navItems = [
    "HOME PAGE",
    "ABOUT US",
    "MEMBERS",
    "NEWSROOM",
    "EVENTS",
    "GALLERY",
    "CAREERS",
    "CONTRIBUTE",
    "ALUMNI TESTIMONIALS",
    "ENGAGE",
    "BLOG",
    "MORE",
  ];

  return (
    <header className="header-wrapper">

      {/* Top Bar */}
      <div className="top-bar">

        {/* LEFT SIDE EMPTY (matches screenshot) */}
        <div></div>

        {/* RIGHT SIDE SOCIAL + AUTH */}
        <div className="top-right">
          <span className="follow-text">Follow :</span>

          <button className="fb-btn">Facebook</button>
          <button className="ln-btn">LinkedIn</button>

          <a href="#" className="auth-link">REGISTER</a>
          <span className="separator">::</span>
          <a href="#" className="auth-link">LOGIN</a>
        </div>

      </div>

      {/* Logo + Title */}
      <div className="main-header">
        <div className="logo-section">
          <img src="/cdac.png" alt="CDAC Logo" className="cdac-logo" />
          <div className="titles">
            <h1>ACTS CDAC Hyderabad</h1>
            <p>Alumni Association</p>
          </div>
        </div>
      </div>

      {/* Orange Navigation Bar */}
      <nav className="nav-bar">
        <ul>
          {navItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </nav>

    </header>
  );
}
