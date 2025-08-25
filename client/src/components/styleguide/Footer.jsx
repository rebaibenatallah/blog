import React from "react";
import logo from "../../assets/Logo.svg";

function Footer() {
  return (
    <div className="footer">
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
              <a className="body01 text-white">Privacy Policy</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container search-box">
        <h2>Subscribe to our news letter to get latest updates and news</h2>
        <input
          className="input"
          type="email"
          name=""
          id=""
          placeholder="Enter Your Email"
        />
        <button className="btn margin-0">Subscribe</button>
      </div>
    </div>
  );
}

export default Footer;
