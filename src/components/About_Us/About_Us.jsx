import React from 'react'
import Hero from './Hero'
import Headline from './Headline/Headline'
import More from './More/More'
import Question from './Question/Question'

// `bg-richblack` on the wrapper: the sections alternate between the textured
// `app__bg` plate and flat black, and without a base colour any gap between
// them showed the browser's white page background.
function About_Us() {
  return (
    <div className="bg-richblack">
      <Hero />
      <Headline />
      <More />
      <Question />
    </div>
  )
}

export default About_Us
