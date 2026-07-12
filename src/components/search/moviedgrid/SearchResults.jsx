import React from "react";
import ResultGrid from "./ResultGrid";
import '../../../styles/search/searchresult.css'
function SearchResults() {
  return (
    <div className="resultcontainer">
      <h2 className="resulttotal">24 Results For inception</h2>
      <div className="resultsavailable">
        <ResultGrid />
      </div>
      <button className="load">Load More Results</button>
    </div>
  );
}

export default SearchResults;
