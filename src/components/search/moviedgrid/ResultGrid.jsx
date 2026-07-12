import React from 'react'
import MovieCard from './MovieCard';
import '../../../styles/search/result.css'
const ResultGrid = () => {
  const cardData = Array(20).fill({});
  return (
    <div className='resultgridcontainer'>
      {
        cardData.map((item, index) => (
            <MovieCard
            key={index}
            onClick={() => console.log("card clicked")}
            />
        ))
      }
    </div>
  )
}

export default ResultGrid
