import React from "react";
import logo from "../../assets/Logo.svg";

function NavBar() {
  return (
    <>
      <div className="navbar width-max">
        <div className="container flex-sb">
          <div className="logo">
            <img src={logo} alt="" />
          </div>
          <div className="right">
            <ul>
              <li>
                <a className="body01 text-white">Home</a>
              </li>
              <li>
                <a className="body01 text-white">Blog</a>
              </li>
              <li>
                <a className="body01 text-white">About Us</a>
              </li>
              <li>
                <a className="body01 text-white">Contact us</a>
              </li>
              <li>
                <button className="btn-nav">Subscribe</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default NavBar;
