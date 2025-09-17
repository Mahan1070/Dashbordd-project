import React from "react";
import "./Features.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowUp } from "@fortawesome/free-solid-svg-icons";
export default function Features() {
  return (
    <div className="features">
      <div className="featureItem">
        <span className="featureTitle">Revanue</span>
        <div className="featureContainer">
          <span className="featureMoney">
            $2,514
          </span>
          <span className="featureRate" >
            -11.4  <FontAwesomeIcon icon={faArrowDown} className="featureIcon negative"/>
          </span>
        </div>
        <span className="featureSub">
            Compared to last month
        </span>
      </div>
      <div className="featureItem">
        <span className="featureTitle">Cost</span>
        <div className="featureContainer">
          <span className="featureMoney">
            $3,917
          </span>
          <span className="featureRate" >
            +2.7  <FontAwesomeIcon icon={faArrowUp} className="featureIcon "/>
          </span>
        </div>
        <span className="featureSub">
            Compared to last month
        </span>
      </div>
      <div className="featureItem">
        <span className="featureTitle">Sales</span>
        <div className="featureContainer">
          <span className="featureMoney">
            $4,386
          </span>
          <span className="featureRate" >
            -1.4  <FontAwesomeIcon icon={faArrowDown} className="featureIcon negative"/>
          </span>
        </div>
        <span className="featureSub">
            Compared to last month
        </span>
      </div>
    </div>
  );
}
