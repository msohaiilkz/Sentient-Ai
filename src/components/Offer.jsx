import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

function Offer() {
  return (
    <main id="services" className="max-w-screen-2xl w-full mx-auto">
      <div
        data-scroll
        data-scroll-speed="-.5"
        className="lg:flex justify-between  md:p-14 p-4  "
      >
        <div className="lg:w-1/2 lg:ps-32 font-inria font-serif">
          <h3 data-aos="fade-down" className="md:text-[24px] text-base md:mt-0 mt-5 tracking-[7px] ">
            HOW WE CAN HELP YOU
          </h3>
          <h1 data-aos="fade-up" className="text-[40px] sm:text-[64px] font-bold leading-[39px] sm:leading-[63px] mt-10">
            Services <br />
            <span className="text-[#47DFDF] ms-32"> We Offer</span>{" "}
          </h1>
        </div>

        <div data-aos="fade-left" className="lg:w-1/2 lg:px-24  ">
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

          <div className="mt-8">
            <a
              href="#contact"
              className="custom-button border rounded-full text-lg px-6 w-fit  py-3 flex items-center cursor-pointer"
            >
              Lets Talk <FaArrowRightLong className="ms-4" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Offer;
