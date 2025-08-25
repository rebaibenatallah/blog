import React from "react";

function AboutUs() {
  return (
    <div className="about-us container">
      <div className="left">
        <p className="title">ABOUT US</p>
        <h2>We are a community of content writers who share their learnings</h2>
        <p className="body01">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <p className="link">Read More {">"}</p>
      </div>
      <div className="right">
        <p className="title">Our mision</p>
        <h2>Creating valuable content for creatives all around the world</h2>
        <p className="body01">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
