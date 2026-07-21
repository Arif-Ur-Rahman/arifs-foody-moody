import React from 'react';
import { Link } from 'react-router-dom';

import { SubHeading, Reveal } from '../../components';
import { images } from '../../constants';

const FindUs = () => (
  <div className="app__bg app__wrapper section__padding relative h-auto overflow-visible min-[1151px]:h-[750px] min-[1151px]:overflow-hidden" id="contact">
    <div className="app__wrapper_info">
      <Reveal variant="blur">
        <SubHeading title="Contact" />
        <h1 className="headtext__cormorant" style={{ marginBottom: '3rem' }}>Find Us</h1>
      </Reveal>
      <Reveal variant="up" delay={150}>
        <p className="p__opensans">Lane Ends Bungalow, Whatcroft Hall Lane, Rudheath, CW9 75G</p>
        <p className="p__cormorant" style={{ color: '#DCCA87', margin: '2rem 0' }}>Opening Hours</p>
        <p className="p__opensans">Mon - Fri: 10:00 am - 02:00 am</p>
        <p className="p__opensans">Sat - Sun: 10:00 am - 03:00 am</p>
      </Reveal>
      <Reveal variant="up" delay={300}>
        <Link to = "./about">
        <button type="button" className="btn__foody" style={{ marginTop: '2rem' }}>Visit Us</button>
        </Link>
      </Reveal>
    </div>

    <Reveal variant="left" className="app__wrapper_img">
      <img src={images.findus} alt="finus_img" className="motion-safe:animate-float" />
    </Reveal>
  </div>
);

export default FindUs;
