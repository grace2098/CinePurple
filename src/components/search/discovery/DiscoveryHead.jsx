import React from 'react'
import SearchInput from './SearchInput'
import '../../../styles/search/discovery.css'
const DiscoveryHead = () => {
  return (
    <div className='discoverycontainer'>
      <div className="disc">
        <h1>DiscoveryHub</h1>
        <p>Search across 50+ streaming platforms and find where to watch your next favourite story</p>
      </div>
       <SearchInput />
    </div>
  )
}

export default DiscoveryHead
