import React from 'react';

const Headline = () => {
    return (
        <section className="bg-black">
            <div className="overflow-x-hidden max-[768px]:px-[3%] max-[768px]:py-[2%]">
                <div className="mb-24 mt-24 grid grid-cols-3 justify-items-center max-[768px]:mb-12 max-[768px]:mt-12 max-[768px]:grid-cols-1 max-[500px]:mb-12 max-[500px]:mt-12 max-[500px]:grid-cols-1 min-[501px]:max-[720px]:grid-cols-2 min-[501px]:max-[720px]:gap-2 min-[721px]:max-[1100px]:grid-cols-3 min-[721px]:max-[1100px]:gap-2">
                    <div className="mb-8 w-full max-w-[300px] rounded-tr-[3rem] rounded-bl-[3rem] bg-[rgb(99,86,11)] p-8 text-white min-[501px]:max-[720px]:w-[200px] min-[721px]:max-[1100px]:w-[220px]">
                        <div className="mb-4 text-center">
                            <i className="fa fa-clock-o rounded-full bg-[green] p-4 w-12 text-white"></i>
                        </div>
                        <div className="flex flex-col text-center text-white">
                            <span>Fresh Food All-Time</span>
                            <span>We Serve To Your Satisfaction</span>
                        </div>
                    </div>

                    <div className="mb-8 w-full max-w-[300px] rounded-tr-[3rem] rounded-bl-[3rem] bg-[rgb(99,86,11)] p-8 text-white min-[501px]:max-[720px]:w-[200px] min-[721px]:max-[1100px]:w-[220px]">
                        <div className="mb-4 text-center">
                            <i className="fa fa-map-marker rounded-full bg-[green] p-4 w-12 text-white"></i>
                        </div>
                        <div className="flex flex-col text-center text-white">
                            <span>Multi-National Food</span>
                            <span>Foods From All Over The World</span>
                        </div>
                    </div>

                    <div className="mb-8 w-full max-w-[300px] rounded-tr-[3rem] rounded-bl-[3rem] bg-[rgb(99,86,11)] p-8 text-white min-[501px]:max-[720px]:w-[200px] min-[721px]:max-[1100px]:w-[220px]">
                        <div className="mb-4 text-center">
                            <i className="fa fa-phone rounded-full bg-[green] p-4 w-12 text-white"></i>
                        </div>
                        <div className="flex flex-col text-center text-white">
                            <span>Chef At Your Home</span>
                            <span>Our Chef Will Cook At Your Home</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Headline;