import React from 'react'
import Movierow from './Movierow'
import TrendImg from '../../../assets/icons8-fire-48.png'
import '../../../styles/landing/trending.css'
const TrendingContainer = () => {
  return (
    <div className='trendcontainer'>
        <div className="trendname">
            <img src={TrendImg} />
            <h2>Trending Now</h2>
        </div>
      <Movierow />
    </div>
  )
}

export default TrendingContainer
