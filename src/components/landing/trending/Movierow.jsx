import React from 'react'
import Cards from './Cards'
import '../../../styles/landing/movierow.css'
const Movierow = () => {
    const cardData = Array(12).fill({});
  return (
    <div className='movierowcontainer'>
      {
        cardData.map((item, index) => (
            <Cards 
            key={index}
            onClick={() => console.log("card clicked")}
            />
        ))
      }
    </div>
  )
}

export default Movierow
