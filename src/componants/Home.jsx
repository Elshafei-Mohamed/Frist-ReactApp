import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Cards from "./Cards";
import Slider from "./Slider";
import "./Componants.css";
function Home() {
  return (
    <div>
      <Header />
      <Slider />
      <Cards />
      <Footer />
    </div>
  );
}

export default Home;
