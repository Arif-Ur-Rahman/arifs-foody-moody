import React from "react";

const Question = () => {
  return (
    <section className="mx-auto overflow-x-hidden">
      <div className="mx-[8%] my-[4%] max-[768px]:m-[2%]">
        <div className="mb-0 text-center">
          <h1 className="mt-4 text-[3rem] text-[#222020] max-[768px]:mt-[-0.5rem] max-[768px]:text-[2.4rem] min-[801px]:max-[1000px]:mt-[-2rem] min-[801px]:max-[1000px]:text-[2.4rem] min-[1001px]:max-[1300px]:mt-[-2rem] min-[1001px]:max-[1300px]:text-[2.4rem]">Have Question In Mind?</h1>
          <p className="mb-0 mt-8 text-center text-lg max-[768px]:mx-4 min-[601px]:max-[1000px]:mx-12 min-[1001px]:max-[1300px]:mx-20">
            If you any question, Please feel free to ask. We are open 24/7.
          </p>
        </div>
        <div>
          <div>
            <form className="relative mx-auto my-8 w-full max-w-[400px] rounded-lg bg-[#f9f9f9] p-5 shadow-[0px_0px_10px_rgba(0,0,0,0.1)] max-[768px]:p-[15px]">
              <input
                className="mb-2.5 w-full rounded-[5px] border border-[#ccc] p-2.5 max-[768px]:w-[25rem] max-[420px]:w-[15rem]"
                type="email"
                placeholder="youremail@gmail.com"
              />
              <a href="/" className="block w-full cursor-pointer rounded-[5px] border-none bg-[#FFC727] p-2.5 text-center text-white no-underline transition-colors duration-300 ease-in-out hover:bg-[#ffa500] max-[768px]:w-[100px] max-[420px]:w-[80px]">
                <span className="inline-block align-middle">Send</span>
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Question;
