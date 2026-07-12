import React from "react";
import logo from "../../assets/icons8-movie-100.png";
import youtube from "../../assets/icons8-youtube-48.png";
import netflix from "../../assets/icons8-netflix-48.png";
import hulu from "../../assets/icons8-hulu-32.png";
import "../../styles/footer.css";
const Footer = () => {
  return (
    <div className="footercontainer">
      <div className="brand">
        <div className="logo">
          <img src={logo} />
          <h2>CINESCOUT</h2>
        </div>
        <p>
          The ultimate destination for cinematic discovery.Find your next
          favourte story and where to watch it with ease
        </p>
      </div>
      <div className="nav">
        <h3>Navigation</h3>
        <ul className="navbarbottom">
          <li>Home</li>
          <li>Discover</li>
          <li>Watchlist</li>
        </ul>
      </div>
      <div className="contact">
        <h3>Contact Us At</h3>
        <a href="mailto:olachigrace196@gmail.com">Olachigrace196@gmail.com</a>
        <div className="footercontacts">
          <img src={netflix} />
          <img src={hulu} />
          <img src={youtube} />
        </div>
      </div>
      <div className="copyright">@ 2026 CINESCOUT. All rights reserved.</div>
    </div>
  );
};

export default Footer;
