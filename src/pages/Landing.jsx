import React from "react";
import Navbar from "../components/layout/Navbar";
import "../styles/Landing.css";
const Landing = () => {
  return (
    <div>
      <div className="landingnav">
        <Navbar
          links={["Trending", "My List", "Discover"]}
          showSignup={true}
          showSearch={true}
        />
      </div>
    </div>
  );
};

export default Landing;
