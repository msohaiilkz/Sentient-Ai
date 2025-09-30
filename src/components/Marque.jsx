import React from "react";
import { motion } from "framer-motion";


function Marque() {
  return (
    <main className="bg-[#F2F4F5] mt-28">
      <div className="w-full pb-10 rounded-t-3xl">
        {/* marqueeeee */}
        <div data-aos="fade-up" className="rounded-full  font-semibold py-3 ">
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
        <div className="max-w-screen-2xl w-full mx-auto px-4 justify-between items-center mt-32 md:mt-48">
          <div data-aos="fade-up" className="  font-serif">
            <h1 className="font-Inria text-[30px] md:text-[48px] text-center leadingg-[46px] font-semibold">
              Transform Your Business With{" "}
              <span className="text-[#47DEDE]"> AI-Powered</span> Solutions That
              Are Built To Innovate And Scale.
            </h1>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Marque;
