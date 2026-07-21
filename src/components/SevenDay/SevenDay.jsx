import React from 'react';

function SevenDay() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-[#f5f5f5] py-[100px] text-center">
        <img src="/path/to/hero-image.jpg" alt="Seven Days Bonus" />
        <h1 className="mb-5 text-4xl font-bold text-[#333]">Exclusive Seven Days Bonus</h1>
        <p className="mb-10 text-lg text-[#666]">Order for 7 days in a row and get a special bonus!</p>
      </div>

      {/* Main Content */}
      <div>
        <h2>How It Works</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.
          Praesent libero. Sed cursus ante dapibus diam.
        </p>
        <ul>
          <li>Order for 7 consecutive days.</li>
          <li>Receive your special bonus on the 8th day.</li>
          <li>Enjoy exclusive benefits!</li>
        </ul>
        <div>
          <h3>Bonus Details</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.
            Praesent libero. Sed cursus ante dapibus diam.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SevenDay;
