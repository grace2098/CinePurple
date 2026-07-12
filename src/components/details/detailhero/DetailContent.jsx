import React from "react";
import movie from "../../../assets/What happens when u go adventuring Finn_.jpg";
import Star from "../../../assets/icons8-star-filled-48.png";
import Button from "../../funtionality/Button";
import "../../../styles/details/detailContent.css";
const DetailContent = () => {
  return (
    <div className="detailcontentcontainer">
      <div className="moviedescription">
        <div className="detailimage">
          <img src={movie} alt="" />
        </div>
        <div className="descriptioncontent">
          <div className="moviegenre">
            <span className="sci">sci-fi</span>
            <span className="adv">Adventure</span>
          </div>
          <h1 className="movietitle">Finn&Jake Adventures with Marcie</h1>
          <div className="moviedets">
            <p className="words">2024</p>
            <span className="period"></span>
            <p className="words">2h.30m</p>
            <span className="period"></span>
            <span className="movierange">PG.15</span>
            <span className="period"></span>
            <span className="rating">
              <img src={Star} />
              8.7
            </span>
          </div>
        </div>
      </div>
      <div className="columnbtns">
        <Button />{" "}
      </div>
    </div>
  );
};

export default DetailContent;
