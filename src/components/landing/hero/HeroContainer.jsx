import React from 'react'
import HeroLayout from "../hero/HeroLayout";
import Content from "../hero/Content";
import '../../../styles/landing/Herocontainer.css'
const HeroContainer = () => {
  return (
    <div className='totalherocontainer'>
      <HeroLayout />
      <div className="totalcontent">
          <Content />
      </div>
    </div>
  )
}

export default HeroContainer
