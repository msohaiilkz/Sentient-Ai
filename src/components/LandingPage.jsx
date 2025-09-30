import { useEffect, useRef } from "react";
import hero from "../assets/media/hero.mp4";
import { FaArrowDown, FaArrowRightLong } from "react-icons/fa6";


function LandingPage() {

  const scrollRef = useRef(null);

;


  return (
    <main data-aos="fade-down" className="pt-12 relative  min-h-screen">
    <video
  src={hero}
  className="absolute mt-16  inset-0 h-full w-full object-cover bg-center transform scale-125"
  autoPlay
  loop
  muted
  playsInline
/>

    <div className="max-w-screen-2xl px-0 lg:px-32  w-full  mx-auto  relative z-10 mt-10"> 
      <div className="text-Structure mt-52 md:px-14 px-3">
        <div className="mb-6  text-[24px] tracking-[7px] ">
          <p className="md:text-sm text-xs font-normal">INNOVATION AT EVERY TURN</p>
        </div>
        {[
          "We Provide successful ",
          "implementation AI software",
          "Development solutions and",
          "innovative solutions for any",
          "Challenges you face",
        ].map((item, index) => (
          <div
            key={index}
            className="font-semibold text-[36px] md:text-[48px] leading-[46px] tracking-tighter"
          >
            <h1 className="md:text-[40px] text-3xl font-normal">{item}</h1>
          </div>
        ))}
  
        <div className="mt-8">
          <a
            href="#contact"
            className="custom-button  text-lg px-6 w-fit py-3 flex items-center cursor-pointer"
          >
            Lets Talk  <FaArrowRightLong className="ms-4" />
          </a>
        </div>
      </div>
  
      <div className=" mb-10 md:block hidden lg:flex justify-end gap-x-24 items-center px-14 me-48 lg:mt-8">
        <a href="#about" className="flex gap-5 items-center cursor-pointer text-[24px] pt-40 ">
          <div className="rounded-full text-lg uppercase lg:-mt-8">
            <FaArrowDown />
          </div>
          <div className="hidden lg:block text-[#000]">
            Scroll <br /> to explore
          </div>
          <div className="lg:hidden text-[#000]">Scroll to explore</div>
        </a>
      </div>
    </div>
  </main>
  
  );
}

export default LandingPage;
