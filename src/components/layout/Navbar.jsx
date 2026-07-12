import React from "react";
import "../../styles/Navbar.css";
import logoimg from "../../assets/icons8-movie-100.png";
import searchimg from "../../assets/icons8-search-100.png";
import userimg from "../../assets/icons8-user-96.png";
import { useState } from "react";
const Navbar = ({ links, showSignup, showSearch }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="navbarContainer">
      <div className="logo">
        <img src={logoimg} />
        <h2>CINESCOUT</h2>
      </div>
      <ul className="navbarextra">
        {links.map((link, i) => (
          <li key={i}>{link}</li>
        ))}
      </ul>
      <div className="navbarSandS">
        {showSearch && (
          <button className="navbarSearch">
            <img src={searchimg} />
          </button>
        )}
        {showSignup && <button className="navbarSignup">Sign Up</button>}
        <button className="navbarUser">
          <img src={userimg} alt="" />
        </button>
      </div>
      <div className="mobile-nav">
        <div
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </div>

        {open && (
          <ul className="mobile-menu">
            {links.map((link, i) => (
              <li key={i}>{link}</li>
            ))}
            {showSearch && (
              <button className="mobilenavbarSearch">Search</button>
            )}
            {showSignup && (
              <button className="mobilenavbarSignup">Sign Up</button>
            )}
            <button className="mobileUser">
              <img src={userimg} alt="" />
            </button>
          </ul>
        )}
      </div>
    </div>
  );
};

export default Navbar;
