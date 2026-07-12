import React from "react";
import Castimages from "./Castimages";
import '../../../styles/details/synopsis.css'
const synopsis = () => {
  const castData = Array(5).fill({});
  return (
    <div className="synopsiscontainer">
      <div className="synopsiscontent">
        {/* <div className="line"></div> */}
        <h3>Synopsis</h3>
        <p className="summary">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste nulla
          architecto labore rerum beatae quasi nemo blanditiis sunt harum, ipsum
          saepe officia porro unde amet dolorum voluptatem delectus libero iusto
          ut, repellat nihil minima placeat doloribus! Quos illum distinctio
          maiores. Eligendi quo, quisquam perferendis sunt dolore quibusdam
          necessitatibus repellendus minus.
        </p>
      </div>
      <div className="castcontent">
        <h3>Cast</h3>
        <div className="castdata">
          {castData.map((item, index) => (
            <Castimages key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default synopsis;
