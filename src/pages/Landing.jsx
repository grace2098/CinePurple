import React from "react";
import Navbar from "../components/layout/Navbar";
import HeroContainer from "../components/landing/hero/HeroContainer";
import TrendingContainer from "../components/landing/trending/TrendingContainer";
import Genregrid from "../components/landing/genre/Genregrid";
import Watch from "../components/landing/watch/Watch.jsx";
import Footer from "../components/layout/Footer";
import "../styles/landing/Landing.css";
const Landing = () => {
  return (
    <div className="landingcontainer">
      <div className="landingnav">
        <Navbar
          links={["Trending", "My List", "Contact"]}
          showSignup={true}
          showSearch={true}
        />
      </div>
      <HeroContainer />
      <TrendingContainer />
      <Genregrid />
      <Watch />
      <Footer />
    </div>
  );
};

export default Landing;
