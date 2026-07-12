import React from "react";
import youtube from '../../../assets/icons8-youtube-48.png'
import netflix from '../../../assets/icons8-netflix-48.png'
import hulu from '../../../assets/icons8-hulu-32.png'
// import movie from '../../assets/icons8-sci-fi-64.png'
import '../../../styles/landing/watch.css'
const Watch = () => {
  return (
    <div className="watchcontainer">
      <div className="watchtotal">
          <div className="watchcontent">
            <h2>
              WATCH <span className="theanywhere">ANYWHERE</span>
            </h2>
            <p>
              "Your shortcut to great movies. Discover what’s hot, explore by genre,
              and never wonder what to watch again.”
            </p>
            <div className="verified">
                Verified links
            </div>
          </div>
          <div className="watchimages">
            
           
            <div className="sites"><img src={hulu} /></div>
            <div className="sites"><img src={youtube} /></div>
            <div className="sites"> <img src={netflix} /> </div>
          </div>
      </div>
    </div>
  );
};

export default Watch;
