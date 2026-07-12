import React from "react";
import "../styles/details/Details.css";
import Navbar from "../components/layout/Navbar";
// import Detaillayout from "../components/details/detailhero/Detaillayout";
import DetailContainer from "../components/details/detailhero/DetailContainer";
import Synopsis from "../components/details/synopsis/synopsis";
import Whereto from "../components/details/whereto/Whereto";
const Details = () => {
  return (
    <div className="detailscontainer"> 
      <div className="detailsnav">
        <Navbar
          links={["Home", "My List", "Discover"]}
          showSignup={false}
          showSearch={false}
        />{" "}
      </div>
      {/* <Detaillayout /> */}
      <DetailContainer />
      <div className="synopsisandwhereto">
        <Synopsis />
        <Whereto />
      </div>
    </div>
  );
};

export default Details;
