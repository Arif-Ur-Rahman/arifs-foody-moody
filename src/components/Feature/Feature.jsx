// Feature.js
import React from "react";
import Navbar from "../Navbar/Navbar";
import { Footer } from "../../container";
import Hero from "./Hero/Hero";
import { featureHeroAssets } from "./Hero/HeroCard";
import Steps from "./Steps/Steps";
import FeatureCard from "../FeatureCard/FeatureCard";
import PreLoader from "../preLoader/PreLoader";

function Feature() {
  return (
    <div className="bg-richblack">
      {/* The curtain waits on the hero showcase — three empty tiles are the
          one thing it exists to hide. */}
      <PreLoader
        title1="Our"
        title2="Best"
        title3="Features"
        assets={featureHeroAssets}
      />
      <Navbar />
      <Hero />
      <FeatureCard />
      <Steps />
      <Footer />
    </div>
  );
}

export default Feature;
