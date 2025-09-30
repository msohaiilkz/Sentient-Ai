import React from "react";


function Banner({ bgImage, heading, paragraphs }) {
  return (
    <main
    data-aos="fade-left"
      className="w-full py-40  px-10 bg-[#F2F4F5] relative top-[5.6rem] h-fit left-0 "
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        data-scroll
        data-scroll-speed="-.8"
        className="max-w-screen-2xl w-full mx-auto"
      >
        <div data-aos="fade-right" className="text-Structure mt-10 md:px-6">
          <div className="text-[36px] md:text-[48px] font-bold">
            <h1>{heading}</h1>
          </div>
          {paragraphs.map((item, index) => (
            <div
              key={index}
              className="text-[18px] md:text-[24px] leading-[27px] tracking-tighter w-full md:w-6/12"
            >
              <h1>{item}</h1>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Banner;
