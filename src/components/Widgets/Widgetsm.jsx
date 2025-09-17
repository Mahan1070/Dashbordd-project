import React from "react";
import "./Widgetsm.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { newMembers } from "../../datas";

export default function Widgetsm() {
  return (
    <div className="widgetsm">
      <span className="widgetTitle">New Join Members</span>
      <ul className="widgetsmList">
        {
            newMembers.map((user)=>(
                <li key={user.id} className="widgetsmListItem">
          <img src={user.img} alt="" />
          <div className="widgetsmuser">
            <span className="widgetSmUserName">{user.username}</span>
          <span className="widgetSmUserTitle">{user.title}</span>
          </div>
          <button className="widgetsmBtn">
            <FontAwesomeIcon icon={faEye} className="widgetsmIcon" />
          </button>
        </li>
            ))
        }
      </ul>
    </div>
  );
}
