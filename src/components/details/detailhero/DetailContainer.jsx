import React from 'react'
import Detaillayout from './Detaillayout';
import DetailContent from './DetailContent';
import '../../../styles/details/detailContainer.css';
const DetailContainer = () => {
  return (
    <div className='containerdetail'>
      <Detaillayout />
      <div className="absolute">
        <DetailContent />
      </div>
    </div>
  )
}

export default DetailContainer
