import React from "react";
import img from "../../assets/featur-img.jpg";

function Featured() {
  return (
    <div className="container">
      <div className="featured">
        <div className="left">
          <h2>Featured Post</h2>
          <div className="post">
            <div className="post-img">
              <img src={img} alt="" />
            </div>
            <div className="post-info">
              <p>
                By <span>John Doe</span> | May 23,2022
              </p>
              <h3>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor.
              </h3>
              <p className="body01 color-gry">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </div>
            <button className="btn margin-0">Read More {">"}</button>
          </div>
        </div>
        <div className="right">
          <div className="head-posts">
            <h3>All Posts</h3>
            <p>View All</p>
          </div>
          <div className="post">
            <label>
              By <span>John Deo</span> | Aug 23, 2021
            </label>
            <h4>
              8 Figma design systems that you can download for free today.
            </h4>
          </div>
          <div className="post active">
            <label>
              By <span>John Deo</span> | Aug 23, 2021
            </label>
            <h4>
              8 Figma design systems that you can download for free today.
            </h4>
          </div>
          <div className="post">
            <label>
              By <span>John Deo</span> | Aug 23, 2021
            </label>
            <h4>
              8 Figma design systems that you can download for free today.
            </h4>
          </div>
          <div className="post">
            <label>
              By <span>John Deo</span> | Aug 23, 2021
            </label>
            <h4>
              8 Figma design systems that you can download for free today.
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
