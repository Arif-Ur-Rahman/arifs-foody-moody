import React from "react";
const Button = (props) => {
  console.log(props.link);
  return (
    <button type="button" className="btn mx-4 border-none bg-transparent bg-[linear-gradient(90deg,#ffb87d_0%,#ff3d99_100%)] text-white hover:bg-[linear-gradient(300deg,#ffb87d_0%,#ff3d99_100%)]">
      <a className="text-light text-uppercase no-underline" href="{{props.link}}">
        {props.title}
      </a>
    </button>
  );
};

export default Button;
