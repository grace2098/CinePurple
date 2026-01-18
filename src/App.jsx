import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "../src/pages/Landing";
import Search from "./pages/Search";
import Details from "./pages/Details";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* <Route path="/search" element={<Search />} /> */}
      {/* <Route path="/movie/:id" element={<MovieDetails />} /> */}
      {/* <Route path="/watchlist" element={<Watchlist />} /> */}
    </Routes>
  );
};

export default App;
