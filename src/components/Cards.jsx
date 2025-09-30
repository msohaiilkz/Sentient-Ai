import React from "react";
import ball from "../assets/media/Website-Video--2.gif";
import abstract from "../assets/media/gif-1.gif";
import tru from "../assets/media/Website-Video--3.gif";

function Cards() {
  return (
    <main className="bg-[#EEF0F2] rounded-t-3xl max-w-screen-2xl w-full mx-auto">
      <div className="md:p-14 p-4 flex lg:flex-row md:flex-row sm:flex-nowrap overflow-x-auto justify-between gap-5 item-center lg:space-y-0 scrollbar-hide">
        <div data-aos="fade-right" className="shadow-2xl bg-white border rounded-3xl min-w-[300px] p-8">
          <div className="border-[#47DFDF] border rounded-full inline-block px-2 py-1  lg:px-3">
            <h1 className="text-[28px] lg:text-[40px] text-center p-1">01</h1>
          </div>
          <h1 className="text-[22px] sm:text-[34px] mt-5 leading-[41px]">
            High internal <br />
            quality control
          </h1>
          <div>
            <img alt="" src={ball} autoPlay loop muted />
          </div>
        </div>

        <div data-aos="fade-up" className="shadow-2xl bg-white border rounded-3xl min-w-[300px] p-8 flex flex-col-reverse lg:block">
          <img alt="" src={abstract} autoPlay loop muted />
          <div>
            <div className="border-[#47DFDF] border rounded-full inline-block px-2 py-1  lg:px-3">
              <h1 className="text-[28px] lg:text-[40px] text-center  p-1">02</h1>
            </div>
            <h1 className="text-[22px] sm:text-[34px] leading-[41px] mt-5">
              Experience certified <br />
              in many technologies <br />
              and methodologies
            </h1>
          </div>
        </div>

        <div data-aos="fade-left" className="shadow-2xl bg-white border rounded-3xl min-w-[300px] p-8">
          <div className="flex sm:block flex-col-reverse">
            <h1 className="text-[22px] sm:text-[34px] leading-[41px]">
              Support 24/7 for <br />
              uninterrupted <br />
              operation
            </h1>
            <div className="border-[#47DFDF] border rounded-full inline-block px-3 mt-5  px-2 py-1  lg:px-3">
              <h1 className="text-[28px] lg:text-[40px] text-center p-1">03</h1>
            </div>
          </div>
          <div>
            <img alt="" src={tru} autoPlay loop muted />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cards;
