import React from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function Buttons() {
  return (
    <div className="container button-social">
      <div className="buttons-box">
        <h2>Buttons</h2>
        <div className="">
          <div className="">
            <button className="btn">Read More {">"}</button>
            <p className="body01">Button</p>
          </div>
          <div className="">
            <button className="btn btn-hover">Read More {">"}</button>
            <p className="body01">Button hover</p>
          </div>
        </div>
      </div>
      <div className="social-box">
        <h2>Social wrapper</h2>
        <div className="icons-box">
          <FacebookOutlinedIcon />
          <TwitterIcon />
          <InstagramIcon />
          <LinkedInIcon />
        </div>
      </div>
    </div>
  );
}

export default Buttons;
