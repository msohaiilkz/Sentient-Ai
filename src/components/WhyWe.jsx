import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

function WhyWe() {
  return (
    <main className="max-w-screen-2xl w-full mx-auto">
      <div
        data-scroll
        data-scroll-speed="-.6"
        className="flex flex-col-reverse lg:flex-row justify-between  px-4 lg:px-14 my-20   "
      >
        <div data-aos="fade-left" className="lg:w-1/2 lg:px-24 md:mt-0 mt-5 ">
          <p className="mb-10">
            At SentientsAI, we’re your strategic partner in innovation. Our
            skilled development team is dedicated to delivering tailored
            solutions that meet your unique needs and drive your business
            success.{" "}
          </p>

          <p>
            We specialize in implementing new capabilities, modernizing legacy
            systems, and optimizing the effectiveness and efficiency of your
            existing operations.
          </p>

          <div className=" mt-8 ">
            <a
              href="#contact"
              className="custom-button border rounded-full text-lg px-6 w-fit py-3 flex items-center cursor-pointer"
            >
              Lets Talk <FaArrowRightLong className="ms-4" />
            </a>
          </div>
        </div>

        <div  className="lg:w-1/2 font-serif font-inria ps-0 lg:ps-24">
          <h3 data-aos="fade-down" className="text-[24px] tracking-[7px] ">YOUR PARTNER</h3>
          <h1 data-aos="fade-up" className="text-[40px] sm:text-[64px] font-bold leading-[39px] sm:leading-[63px] mt-10">
            Why <span className="text-[#47DFDF]">Choose</span> <br />
            SentientAI?
          </h1>
        </div>
      </div>
    </main>
  );
}

export default WhyWe;
