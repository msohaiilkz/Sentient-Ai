import React from "react";

function Strategy({ data, id }) {
  return (
    <div id={id}>
      {data.mainHeading && (
        <h1
          data-aos="fade-down"
          className={`max-w-screen-2xl w-full mx-auto text-[50px] font-bold font-inria-serif bg-clip-text text-transparent bg-gradient-to-b from-[#E5F3F4] to-[#7D7D7D4D] ${data.direction === "reverse" ? "px-6 md:px-10" : "text-end pr-24"
            }`}
        >
          {data.mainHeading}
        </h1>
      )}
      <div
        data-aos="fade-up"
        className={`px-6 md:px-10 py-20 ${data.direction !== "reverse" ? "bg-[#F2F4F5]" : "bg-[#E5F3F4]"}`}
      >
        <div
          className={`max-w-screen-2xl w-full mx-auto lg:flex items-center ${data.direction === "reverse" ? "flex-row-reverse" : ""
            } gap-32 xl:gap-64 space-y-10 lg:space-y-0`}
        >
          <div id="strategy" className="w-full space-y-8">
            <h2
              data-aos="fade-left"
              className="text-[30px] md:text-[48px] font-bold font-inria-sans"
            >
              {data.heading}
            </h2>
            <div>
              {data.para.map((paraItem, index) => (
                <p
                  data-aos="fade-right"
                  className="text-[16px] md:text-[20px] font-normal"
                  key={index}
                >
                  {paraItem}
                </p>
              ))}
            </div>
          </div>



          <div className="w-full max-h-[400px] overflow-hidden relative space-y-4">
            <div className="overflow-y-auto max-h-[380px] scrollbar-hide space-y-4" >

              {data.cardData.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-4 rounded-xl bg-[#EEF0F0] py-6 px-10 transition-all ease-out hover:scale-105 hover:shadow-lg ${item.disable ? "opacity-30" : ""
                    }`}
                >
                  <div className="text-[#7D7D7D] text-[10px] md:text-[16px]">
                    {item.no}
                  </div>
                  <div className="font-semibold">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Strategy;
