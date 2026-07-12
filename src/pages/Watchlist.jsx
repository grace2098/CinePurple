import React from 'react'
import Navbar from "../components/layout/Navbar"
import "../styles/watch/watchlist.css";
const Watchlist = () => {
  return (
   <div className='Watchlistcontainer'>
   <div className="watchingnav">
        <Navbar
          links={["Trending", "My List", "Contact"]}
          showSignup={true}
          showSearch={true}
        />
      </div>
   
   </div>
   
  )
}

export default Watchlist
