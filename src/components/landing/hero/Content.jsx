import React from 'react'
import RatingStar from '../../../assets/icons8-star-filled-48.png'
import Button from '../../funtionality/Button'
import '../../../styles/landing/Content.css'
const Content = () => {
  return (
    <div className='contentcontainer'>
      <div className="contentname">
        <h1>THE KNIGHT'S <span>RING</span></h1>
        <h4 className='star'><img src={RatingStar} />8.7</h4>
      </div>
      <div className='contentsynopsis'>
         Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
         Earum, omnis maiores ducimus ex nihil vel doloribus neque quod veniam
         reprehenderit ab quibusdam aut enim facilis laudantium temporibus ut.
      </div>
      <Button />
    </div>
  )
}

export default Content
