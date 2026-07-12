import React from 'react'
import Watch from '../../assets/icons8-play-24.png'
import Add from '../../assets/icons8-plus-24.png'
import '../../styles/Button.css'
const Button = () => {
  return (
    <div className='buttonContainer'>
      <button className='watch'>
        <img src={Watch}/>
        Trailer
      </button>
      <button className='add'>
        <img src={Add} />
        Watchlist
      </button>
    </div>
  )
}

export default Button
