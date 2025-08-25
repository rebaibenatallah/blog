import React from "react";

function Hero() {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-info">
          <p style={{ marginBottom: "20px" }}>
            POSTED ON <strong>STARTUP</strong>
          </p>
          <h1>Step-by-step guide to choosing great font pairs</h1>
          <p className="body01 " style={{ marginTop: "20px" }}>
            By <span>James West</span> | May 23,2022
          </p>
          <p className="body01">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident.
          </p>
          <button className="btn">Read More {">"}</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
