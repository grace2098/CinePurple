import React from 'react'
import MovieImg from '../../../assets/wallhaven-28w5og.jpg'
import MovieStar from '../../../assets/icons8-star-filled-48.png'

import '../../../styles/search/moviecard.css'
const MovieCard = () => {
  return (
    <div className='moviecardcontainer'>
      <img src={MovieImg} />
            <div className="moviecardetail">
              <h4>Adventure Time</h4>
              <div className="moviecardrating">
                  <h4>Comedy  .40mins</h4>
                   <div></div>
              </div>
            </div>
            <h4 className='moviecardstar'><img src={MovieStar} />8.7</h4>
            
    </div>
  )
}

export default MovieCard


