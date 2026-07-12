import React from "react";
import img1 from "../../../assets/icons8-romance-50 (1).png";
import "../../../styles/details/cast.css";
const castimages = () => {
  return (
    <div className="castcontainer">
      <div className="castimg">
        <img src={img1} />
      </div>
      <p>Isaac</p>
    </div>
  );
};

export default castimages;
