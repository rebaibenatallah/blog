import React from "react";
import SouthIcon from "@mui/icons-material/South";
import ImgFile from "../../assets/file Aa.svg";

function Typography() {
  return (
    <div className="box-TG">
      <div className="container">
        <h2>Typography</h2>
      </div>
      <div className="container box-font">
        <div className="box">
          <SouthIcon />
          <h2>Download the Font family 👉</h2>
        </div>
        <div className="box">
          <img src={ImgFile} alt="" />
          <h1>Sen</h1>
        </div>
      </div>
    </div>
  );
}

export default Typography;
