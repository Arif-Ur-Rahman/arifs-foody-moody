import React from 'react';

// On hover the dish name nudges right, the gold rule stretches out from the
// left, and the price brightens — a small "this row is live" cue.
const MenuItem = ({title,price,tags}) => (
  <div className="group my-4 flex w-full cursor-default flex-col">
  <div className="flex items-center justify-between">
    <div className="flex-1">
      <p className="p__cormorant text-golden transition-transform duration-300 ease-out group-hover:translate-x-1.5">{title}</p>
    </div>
    <div className="mx-4 h-px w-[90px] origin-left scale-x-50 bg-golden transition-transform duration-500 ease-out group-hover:scale-x-100" />
    <div className="flex items-end justify-end">
      <p className="p__cormorant transition-colors duration-300 group-hover:text-golden">{price}</p>
    </div>
  </div>

  <div className="mt-[0.2rem] w-full">
    <p className="p__opensans text-graymuted transition-colors duration-300 group-hover:text-white">{tags}</p>
  </div>
</div>
);

export default MenuItem;
