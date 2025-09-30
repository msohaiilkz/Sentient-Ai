import React, { useEffect } from "react";

function AboutExp() {


  return (
    <main className="max-w-screen-2xl w-full mx-auto mt-24 ">
      <div className="text-center">
        <h1 data-aos="fade-up" className="uppercase tracking-[7px] text-[24px]  text-black py-10 " >WHO WE ARE</h1>
        <h1 data-aos="fade-up" className="text-[36px] font-inria-serif text-[#47DFDF] font-bold">Sentient AI <span className="text-black"> Enhancing Your Experience</span> </h1>
      </div>

      <div className="w-full flex flex-wrap gap-y-5 justify-around items-center px-4 mt-5 ">
        <div data-aos="fade-left" className="w-full md:w-1/3 ">
          <p className="leading-[24px]">Our comprehensive approach includes strategic advisor, talent development, and cutting-edge AI solutions to drive sustainable growth, enhance customer experience, improve operational efficiency, and managed risk effectively.</p>
        </div>

        <div data-aos="fade-right" className="w-full md:w-1/3 ">
          <p className="leading-[24px]">SentientAI is an innovative AI products and Services company dedicated to transforming organization into Sentient Enterprises. We Empower businesses to become AI-first by leveraging advanced AI and data strategies.</p>
        </div>

      </div>
    </main>
  );
}

export default AboutExp;
