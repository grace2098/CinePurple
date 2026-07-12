import React from 'react'
import '../../../styles/landing/genre.css'
import Actionimg from '../../../assets/icons8-sword-32.png'
import Scifiimg from '../../../assets/icons8-sci-fi-64.png'
import Romanceimg from '../../../assets/icons8-romance-50 (1).png'
import Comedyimg from '../../../assets/icons8-comedy-48.png'
import Thrillerimg from '../../../assets/icons8-detective-50.png'
import Crimeimg from '../../../assets/icons8-handcuffs-50.png'
import Dramaimg from '../../../assets/icons8-film-noir-50.png'
import Adventureimg from '../../../assets/icons8-adventure-48.png'
import Horrorimg from '../../../assets/icons8-horror-50.png'
import Fantasyimg from '../../../assets/icons8-fantasy-50.png'
const Genregrid = () => {
  return (
    <div className='genrecontainer'>
      <h2>Explore Genres</h2>
      <div className="genregridcontainer">
        
          <button className='genrebtn'>
           <img src={Actionimg} />
           <p>Action</p>
          </button>
          <button className='genrebtn'>
           <img src={Romanceimg} />
           <p>Romance</p>
          </button>
          <button className='genrebtn'>
           <img src={Comedyimg} />
           <p>Comedy</p>
          </button>
          <button className='genrebtn'>
           <img src={Scifiimg} />
           <p>Sci-Fi</p>
          </button>
          <button className='genrebtn'>
           <img src={Crimeimg} />
           <p>Crime</p>
          </button>
    
        
          <button className='genrebtn'>
           <img src={Thrillerimg} />
           <p>Thriller</p>
          </button>
          <button className='genrebtn'>
           <img src={Fantasyimg} />
           <p>Fantasy</p>
          </button>
          <button className='genrebtn'>
           <img src={Horrorimg} />
           <p>Horror</p>
          </button>
          <button className='genrebtn'>
           <img src={Dramaimg} />
           <p>Drama</p>
          </button>
          <button className='genrebtn'>
           <img src={Adventureimg} />
           <p>Adventure</p>
          </button>
       
     
      </div>
      
    </div>
  )
}

export default Genregrid
