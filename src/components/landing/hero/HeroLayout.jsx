import React from 'react'
import layoutimg from "../../../assets/wallhaven-expper.jpg"
import '../../../styles/landing/HeroLayout.css'
const HeroLayout = () => {
  return (
    <div className='layoutcontainer'>
      <div className="overlay"></div>
      <img src={layoutimg} />
    </div>
  )
}

export default HeroLayout
