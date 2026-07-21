import React from "react";
import Navbar from "../Navbar/Navbar";
import {
  AboutUs,
  Chef,
  FindUs,
  Footer,
  Gallery,
  Header,
  Intro,
  Laurels,
  SpecialMenu,
} from "../../container";
import { heroAssets } from "../../container/Header/Header";
import PreLoader from "../preLoader/PreLoader";

function Home() {
  return (
    <div>
      {/* The curtain waits on the hero specifically — that is what is behind it. */}
      <PreLoader
        title1="Welcome"
        title2="To"
        title3="Foody-Moody"
        assets={heroAssets}
      />
      <Navbar />
      <Header />
      <AboutUs />
      <SpecialMenu />
      <Chef />
      <Intro />
      <Laurels />
      <Gallery />
      <FindUs />
      <Footer />
    </div>
  );
}

export default Home;
