import React from 'react'
import "./Topbar.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faBell } from "@fortawesome/free-solid-svg-icons";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";


export default function Topbar({ontoggleSidebar}) {
    
  return (
    <div className='topbar'>
        <div className="topbarWrapper">
            <div className="topLeft">
                {/* <span className="logo">mahan</span> */}
                 <FontAwesomeIcon icon={faBars} className='bars' onClick={ontoggleSidebar} />
            </div>
            <div className="topright">
                <div className="topbarIconContainer">
                    <FontAwesomeIcon icon={faBell} />
                    <span className="topIconBadge">
                        2
                    </span>
                </div>
               
                 <div className="topbarIconContainer">
                   <FontAwesomeIcon icon={faGlobe} />
                    <span className="topIconBadge">
                        2
                    </span>
                </div>
                  <div className="topbarIconContainer">
                    <FontAwesomeIcon icon={faGear} />
                </div>
                <img src="./p-9.jpg" alt="" className='topAvatar'/>
            </div>
        </div>
      
    </div>
  )
}
