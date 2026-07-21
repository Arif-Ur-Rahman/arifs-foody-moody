import React from 'react';

const MenuItem = ({title,price,tags}) => (
  <div className="my-4 flex w-full flex-col">
  <div className="flex items-center justify-between">
    <div className="flex-1">
      <p className="p__cormorant text-golden">{title}</p>
    </div>
    <div className="mx-4 h-px w-[90px] bg-golden" />
    <div className="flex items-end justify-end">
      <p className="p__cormorant">{price}</p>
    </div>
  </div>

  <div className="mt-[0.2rem] w-full">
    <p className="p__opensans text-graymuted">{tags}</p>
  </div>
</div>
);

export default MenuItem;
