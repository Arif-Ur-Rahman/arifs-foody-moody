import React, { useRef, useState } from 'react';
import { BsFillPlayFill, BsPauseFill } from "react-icons/bs"
import { meal } from '../../constants';

const Intro = () => {

  const [playVideo, setPlayVideo] = useState(false);
  const vidRef = useRef();

  const handleVideo= () =>{
    setPlayVideo((prevPlayVideo)=> !prevPlayVideo)

    if(playVideo){
      vidRef.current.pause();
    }else{
      vidRef.current.play();
    }
  }

  return(
  <div className= "relative h-screen">
    <video
      className="h-full w-full object-cover"
      src= {meal}
      ref = {vidRef}
      type= "video/mp4"
      loop
      controls = {false}
      muted
    />

      {/* The scrim lifts once the reel is running so the footage reads clearly. */}
      <div className={`flex__center absolute inset-0 transition-colors duration-700 ease-out ${playVideo ? "bg-[rgba(0,0,0,0.25)]" : "bg-[rgba(0,0,0,0.65)]"}`}>
        <button
          type="button"
          className="flex__center relative h-[100px] w-[100px] cursor-pointer rounded-full border border-golden transition-transform duration-300 ease-out hover:scale-110 active:scale-95"
          onClick={handleVideo}
          aria-label={playVideo ? "Pause the intro video" : "Play the intro video"}
        >
          {/* Two offset rings pulse outward while paused — an invitation to
              press play. They stop once the video is running. */}
          {!playVideo && (
            <>
              <span className="pointer-events-none absolute inset-0 rounded-full border border-golden motion-safe:animate-ripple" />
              <span className="pointer-events-none absolute inset-0 rounded-full border border-golden motion-safe:animate-ripple motion-safe:[animation-delay:1.2s]" />
            </>
          )}
          {playVideo? <BsPauseFill color="#fff" fontSize={30}/> : <BsFillPlayFill color="#fff" fontSize={30}/> }

        </button>
      </div>

  </div>

);
}

export default Intro;
