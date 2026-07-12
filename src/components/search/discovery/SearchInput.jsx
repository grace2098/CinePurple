import React from "react";
import Search from "../../../assets/icons8-search-100.png";
import "../../../styles/search/input.css";
const SearchInput = () => {
  console.log("mounted");
  return (
    <div className="inputcontainer">
      <div className="searchinput">
        <img src={Search} />
        <input type="text" />
        <button className="searchbtn">Search</button>
      </div>
      <div className="searchresults">
        <h5>TOP MATCHES</h5>
        <ul>
          <li>Reset</li>
          <li>Reset</li>
          <li>Reset</li>
          <li>Reset</li>
          <li>Reset</li>
        </ul>
      </div>
    </div>
  );
};
export default SearchInput;
