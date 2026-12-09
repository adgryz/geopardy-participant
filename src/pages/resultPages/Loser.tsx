import { Scenery } from "../../festive/Scenery";

import "./resultPages.css";

export const Loser = () => {
  return (
    <div className="stage resultContainer loserContainer">
      <Scenery flakes={40} />
      <div className="stageContent">
        <div className="resultTitle display loserText">
          Niestety przegrywasz
        </div>
        <img
          alt="pikapikasad"
          className="resultGif loserGif"
          src="https://media.tenor.com/lmA7VALYIAsAAAAM/sad-pikachu.gif"
        />
      </div>
    </div>
  );
};
