import React, { useState } from "react";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import "./Header.css";
import ShopDrop from "../ShopDrop/ShopDrop";
import UserDrop from "../UserDrop/UserDrop";
import { CgMenuBoxed } from "react-icons/cg";
const Header = () => {
  const [showDrop, setShowDrop] = useState(false);
  // const [setShow, setSetShow] = useState(false);
  const [showUser, setShowUser] = useState(false);
  // const [mobileShow, setMobileShow] = useState(false);
  return (
    <div className="Header-body">
      <div className="Header-wrapper">
        <h3>Demmy store</h3>
      </div>
      <article className="right-header-side">
        <nav>
          <ul>
            <li>HOME</li>
            <li onMouseEnter={() => setShowDrop(true)}>SHOP</li>
            <li>ABOUT</li>
          </ul>
        </nav>
        <div className="profile-with-icon">
          <div className="icon-with-count">
            <FaShoppingCart className="icon" />
            <div className="icon-count">0</div>
          </div>
          <div className="icon-with-count">
            <FaHeart className="icon" />
            <div className="icon-count">0</div>
          </div>
          <FaSearch className="icon" />
          <FaUserCircle className="icon" onClick={() => setShowUser(true)} />
        </div>

        {showDrop ? (
          <div
            className="drop-show-body"
            onMouseLeave={() => setShowDrop(false)}
          >
            <ShopDrop />
          </div>
        ) : null}
        {showUser ? (
          <div className="userdrop" onClick={() => setShowUser(false)}>
            <UserDrop />
          </div>
        ) : null}
          
      </article>
      <CgMenuBoxed  className="MENU"/>
    </div>
  );
};

export default Header;
