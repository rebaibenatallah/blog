import React from "react";
import AboutUs from "../components/home/AboutUs";
import Catagory from "../components/home/Catagory";
import Featured from "../components/home/Featured";
import Hero from "../components/home/Hero";

function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <AboutUs />
      <Catagory />
    </>
  );
}

export default Home;
