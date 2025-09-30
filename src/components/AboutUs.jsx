import React from "react";
import { motion } from "framer-motion";
import about from "../assets/vector/about.png";
import video from "../assets/media/Website-Video--4.gif";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <main id="about" className="">
      <div className="w-full py-10">
        {/* marqueeeee */}
        <div data-aos="fade-down" className="rounded-full  font-semibold py-3 ">
          <div className="text flex whitespace-nowrap  font-semibold overflow-hidden  font-serif ">
            <motion.h1
              initial={{ x: 0 }}
              animate={{ x: "-100%" }}
              transition={{ ease: "linear", repeat: Infinity, duration: 15 }}
              className="text-[48px] md:text-[64px] flex font-inria "
            >
              {" "}
              — Where Innovation{" "}
              <span className="text-[#47DFDF] px-4">Meets</span> Simplicity
            </motion.h1>

            <motion.h1
              initial={{ x: 0 }}
              animate={{ x: "-100%" }}
              transition={{ ease: "linear", repeat: Infinity, duration: 15 }}
              className="text-[48px] md:text-[64px] flex font-inria"
            >
              {" "}
              — Where Innovation{" "}
              <span className="text-[#47DFDF] px-4">Meets</span> Simplicity
            </motion.h1>
            <motion.h1
              initial={{ x: 0 }}
              animate={{ x: "-100%" }}
              transition={{ ease: "linear", repeat: Infinity, duration: 15 }}
              className="text-[48px] md:text-[64px] flex font-inria"
            >
              {" "}
              — Where Innovation{" "}
              <span className="text-[#47DFDF] px-4">Meets</span> Simplicity
            </motion.h1>
          </div>
        </div>

        {/* about-us--- */}
        <div className="max-w-screen-2xl w-full mx-auto px-4">
          <div data-aos="fade-down" className=" mt-10 lg:mt-32">
            <img className="mx-auto" src={about} alt="" />
          </div>

          <div className=" w-full  ps-0 lg:ps-24 px-0 flex flex-col-reverse lg:flex-row justify-between items-center flex-wrap ">
            <div data-aos="fade-left" className="lg:w-2/5 ">
              <img alt="" src={video} autoPlay loop muted playsInline className="transform scale-125" />
            </div>

            <div data-aos="fade-right" className="lg:w-3/5 ">
              <div className="text-Structure sm:px-14">
                {[
                  "We Provide successful ",
                  "implementation AI software",
                  "Development solutions and",
                  "innovative solutions for any",
                  "Challenges you face",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="   font-semibold text-[48px]
             leading-[46px] tracking-tighter"
                  >
                    <h1 className="text-3xl md:text-5xl">{item}</h1>
                  </div>
                ))}

                <div className=" mt-8  ">
                  <Link to='../services' className="custom-button border rounded-full text-lg px-6 py-3 flex items-center cursor-pointer w-fit">
                    Our Services <FaArrowRightLong className="ms-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AboutUs;
