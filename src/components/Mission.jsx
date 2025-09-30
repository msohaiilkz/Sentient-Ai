import React, { useEffect } from "react";
import shape from '../assets/media/about.gif'

function Mission() {


  return (
    <main className="max-w-screen-2xl w-full mx-auto mt-24 ">
      <div data-aos="fade-up" className="text-center">
        {/* <h1 className="uppercase tracking-[7px] text-[24px] text-center text-black py-10" >WHO WE ARE</h1> */}
        <h1 className="text-[36px] font-inria-serif  font-bold">Where AI Meets  <span className="text-[#47DFDF]"> Business Consciousness</span> </h1>
      </div>

      <div className="w-full flex flex-wrap  justify-around items-center px-4 mt-16 ">
        <div data-aos="fade-left" className="w-full md:w-1/3 image-container">
          <img src={shape} alt="" />
        </div>


        <div data-aos="fade-right" className="w-full md:w-1/3 leading-[47px] -mt-2 md:-mt-10 ">
          <h1 className="text-[40px] font-semibold">Our Mission</h1>
          <p className="leading-[24px] mt-2 ">Our comprehensive approach includes strategic advisor, talent development, and cutting-edge AI solutions to drive sustainable growth, enhance customer experience, improve operational efficiency, and managed risk effectively.</p>

          <h1 className="text-[40px] font-semibold mt-10">Our Mission</h1>
          <p className="leading-[24px] mt-2 ">Our comprehensive approach includes strategic advisor, talent development, and cutting-edge AI solutions to drive sustainable growth, enhance customer experience, improve operational efficiency, and managed risk effectively.</p>
        </div>

      </div>
    </main>
  );
}

export default Mission;
