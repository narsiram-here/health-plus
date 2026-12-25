import React from "react";


function Solution(props) {
  return (
    <div className="about-text-step">
      <p className="about-text-sTitle">
        <span>
          {props.title}
        </span>
      </p>
      <p className="about-text-description">{props.description}</p>
    </div>
  );
}

export default Solution;
