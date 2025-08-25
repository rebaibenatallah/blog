import React from "react";
import Emoji from "emoji-picker-react";
import Header from "../components/styleguide/Header";
import Typography from "../components/styleguide/Typography";
import Font from "../components/styleguide/Font";
import ColorPalette from "../components/styleguide/ColorPalette";
import Buttons from "../components/styleguide/Buttons";
import NavBar from "../components/styleguide/NavBar";
import Footer from "../components/styleguide/Footer";

function StyleGuide() {
  return (
    <>
      <Header />
      <Typography />
      <Font />
      <ColorPalette />
      <Buttons />
      <NavBar />
      <Footer />
    </>
  );
}

export default StyleGuide;
