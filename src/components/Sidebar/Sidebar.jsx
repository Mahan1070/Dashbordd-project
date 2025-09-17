import React from "react";
import "./Sidebar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faCommentAlt,
  faTimeline,
  faTriangleExclamation,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import {
  faUser,
  faStore,
  faDollarSign,
  faChartBar,
  faEnvelope,
  faCommentDots,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function Sidebar({ isSideBarOpen, ontoggleSidebar }) {
  return (
    <div className={`sidebar ${isSideBarOpen ? "Show" : "Hide"}`}>
      <div className="sidebarWrapper">
        <div className="sidebarMenu">
          <FontAwesomeIcon
            icon={faXmark}
            className="Xmark"
            onClick={ontoggleSidebar}
          />
          <h3 className="sidebarTitle">Dashbord</h3>
          <ul className="sidebarList">
            <Link className="link" to="/">
              <li className="sidebarListItem " onClick={ontoggleSidebar}>
                <FontAwesomeIcon icon={faLayerGroup} />
                Home
              </li>
            </Link>

            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faTimeline} />
              Timeline
            </li>
            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faArrowTrendUp} />
              Sale
            </li>
          </ul>
        </div>
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Quick Menu</h3>
          <ul className="sidebarList">
            <Link className="link" to="/users" onClick={ontoggleSidebar}>
              <li className="sidebarListItem ">
                <FontAwesomeIcon icon={faUser} />
                Users
              </li>
            </Link>
            <Link className="link" to="/newUser" onClick={ontoggleSidebar}>
              <li className="sidebarListItem ">
                <FontAwesomeIcon icon={faUser} />
                NewUsers
              </li>
            </Link>

            <Link className="link" to="/products" onClick={ontoggleSidebar}>
              <li className="sidebarListItem">
                <FontAwesomeIcon icon={faStore} />
                Products
              </li>
            </Link>
            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faDollarSign} />
              Transactions
            </li>
          </ul>
        </div>
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Notifications </h3>
          <ul className="sidebarList">
            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faEnvelope} />
              Mail
            </li>

            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faCommentDots} />
              FeedBack
            </li>
            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faCommentAlt} />
              Massages
            </li>
          </ul>
        </div>
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">Staff </h3>
          <ul className="sidebarList">
            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faBriefcase} />
              Manage
            </li>

            <li className="sidebarListItem">
              <FontAwesomeIcon icon={faTriangleExclamation} />
              Report
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
