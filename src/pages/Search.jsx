import React from 'react'
import Navbar from '../components/layout/Navbar'
import '../styles/Search.css'
const Search = () => {
  return (
    <div className='searchContainer'>
       <div className="searchnav">
          <Navbar
           links={["Home", "Trending", "My List"]}
          showSignup={false}
          showSearch={false} />
      </div>
    </div>
  )
}

export default Search
