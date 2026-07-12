import React from "react";
import Navbar from "../components/layout/Navbar";
import "../styles/search/Search.css";
import DiscoveryHead from "../components/search/discovery/DiscoveryHead";
import SearchResults from "../components/search/moviedgrid/SearchResults";
import Footer from '../components/layout/Footer'

const Search = () => {
  return (
    <div className="searchContainer">
      <div className="searchnav">
        <Navbar
          links={["Home", "Trending", "My List"]}
          showSignup={false}
          showSearch={false}
        />
      </div>
      <DiscoveryHead />
      <SearchResults />
      <Footer />
    </div>
  );
};

export default Search;
