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

      <div className="flex__center absolute inset-0 bg-[rgba(0,0,0,0.65)]">
        <div className="flex__center h-[100px] w-[100px] cursor-pointer rounded-full border border-golden"
        onClick={handleVideo}
        >
          {playVideo? <BsPauseFill color="#fff" fontSize={30}/> : <BsFillPlayFill color="#fff" fontSize={30}/> }

        </div>
      </div>

  </div>

);
}

export default Intro;
