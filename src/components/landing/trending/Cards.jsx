import React from 'react'
import CardImg from '../../../assets/What happens when u go adventuring Finn_.jpg'
import CardStar from '../../../assets/icons8-star-filled-48.png'
import '../../../styles/landing/cards.css'
const Cards = () => {
  return (
    <div className='cardContainer'>
        <img src={CardImg} />
      <div className="carddetail">
        <h4>Adventure Time</h4>
        <div className="cardrating">
            <h4>Comedy.40mins</h4>
            <h4 className='cardstar'><img src={CardStar} />8.7</h4>
        </div>
      </div>
      
    </div>
  )
}

export default Cards
