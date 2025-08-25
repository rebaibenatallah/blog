import React from "react";
import img1 from "../../assets/catagory-icon/Icon.png";
import img2 from "../../assets/catagory-icon/Icon (1).png";
import img3 from "../../assets/catagory-icon/icon (2).png";
import img4 from "../../assets/catagory-icon/business-and-trade 1.png";

function Catagory() {
  return (
    <div className="catagory container">
      <h2>Choose A Catagory</h2>
      <div className="boxs">
        <div className="box">
          <div className="img-box">
            <img src={img1} alt="" />
          </div>
          <h3>Business</h3>
          <p className="body01">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          </p>
        </div>
        <div className="box">
          <div className="img-box">
            <img src={img2} alt="" />
          </div>
          <h3>Startup</h3>
          <p className="body01">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          </p>
        </div>
        <div className="box">
          <div className="img-box">
            <img src={img3} alt="" />
          </div>
          <h3>Economy</h3>
          <p className="body01">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          </p>
        </div>
        <div className="box">
          <div className="img-box">
            <img src={img4} alt="" />
          </div>
          <h3>Technology</h3>
          <p className="body01">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Catagory;
