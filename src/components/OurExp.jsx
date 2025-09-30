import React, { useEffect } from "react";

function AboutExp() {


  const items = [
    {
      number: "01",
      title: "Customer Experience",
      description: "We focus on delivering customized projects that transform raw data into actionable insights and predictive models."
    },
    {
      number: "02",
      title: "Sale & Growth",
      description: "We focus on delivering customized projects that transform raw data into actionable insights and predictive models."
    },
    {
      number: "03",
      title: "Risk & Fraud",
      description: "We focus on delivering customized projects that transform raw data into actionable insights and predictive models."
    },
    {
      number: "04",
      title: "Operational Efficiency",
       description: "We focus on delivering customized projects that transform raw data into actionable insights and predictive models."
    },
  ];


  return (
    <main className="max-w-screen-2xl w-full mx-auto mt-16 md:mt-24 ">
      <div data-aos="fade-up" className="px-4 md:px-44">
        <h1 className="font-inria-serif font-semibold  text-[36px] md:text-[48px] text-center text-black py-10" >Our Experience </h1>
      </div>

      <div className="w-full flex flex-wrap md:flex-nowrap gap-y-10 justify-around items-center px-14 md:px-32 my-10">
  {items.map((item, index) => (
    <div data-aos="fade-down" className="text-center" key={index}>
      <div className="border-[#47DFDF] border rounded-full inline-block px-2">
        <h1 className="text-[28px] lg:text-[40px] text-center p-1">{item.number}</h1>
      </div>
      <div>
        <h1 className="text-[20px] font-semibold">{item.title}</h1>
        <p className="text-[14px] text-[#7D7D7D]">{item.description}</p>
      </div>
    </div>
  ))}
</div>


    </main>
  );
}

export default AboutExp;
