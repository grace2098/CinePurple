import React from 'react'
import heroimg from "../../../assets/wallhaven-expper.jpg"
import '../../../styles/details/detailherocontainer.css'

const Detaillayout = () => {
  return (
    <div className='detailherocontainer'>
      <div className="detailheroimg">
        <div className="overviewdets"></div><img src={heroimg} alt="Hero" /></div>
       
    </div>
  )
}

export default Detaillayout
