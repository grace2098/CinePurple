import React from 'react'
import Sites from './Sites'
import  '../../../styles/details/whereto.css'
const whereto = () => {
     const siteData = Array(3).fill({});
  return (
    <div className='wheretocontainer'>
      <div>
        <h3>Watch Now</h3>
        {siteData.map((item, index) => (
            <Sites key={index} />
          ))}

      </div>
    </div>
  )
}

export default whereto
