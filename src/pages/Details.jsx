import React from "react";
import "../styles/Details.css";
import Navbar from "../components/layout/Navbar";
const Details = () => {
  return (
    <div>
      <div className="detailsnav">
        <Navbar
          links={["Home", "My List", "Discover"]}
          showSignup={false}
          showSearch={false}
        />
      </div>
    </div>
  );
};

export default Details;
