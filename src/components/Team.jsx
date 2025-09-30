import React, { useEffect } from "react";

function Team() {


  const items = [
    {
      
      title: "Chief Executive Officer",
      subtitle: "Chief Executive Officer",
      description: "A data strategist & leader with over 18 of experience lead large scale enterprise data transformation programs around the globe. Enabling customers to build data strategy to better manage, utilize and monetize data, including identifying business improvement , and aligning organizational capabilities."
    },
    {
      
      title: "Mustafa Ramzan ",
      subtitle: "Chief Strategy & Growth Officer",
      description: "A transformational business leader with 2 decades of experience with proven track across FMCGs, Telcom and digital financial services. Seasoned in leading multi-million dollars businesses along with building businesses from scratch. Passionate about consumer insights, data analytics and AI first approach."
    },
    {
      
      title: "Nawaid Akhtar ",
      subtitle: "Heading Digital Transformation",
      description: "With over 28 years of experience in banking business / technology management Nawaid expertise encompasses Enterprise Architecture, systems requirement analysis, design, deployment, and implementation of core banking and digital & allied applications. Extensive experience with platforms such as Misys, Symbols, Temenos, iMal, PiBas, Unibank, EBS, AHBS."
    },
    {
      
      title: "M.Murtaza",
      subtitle: "Heading AI & ML",
      description: "Experience data professional with 11 years of proficiency in data and machine learning architecture, as well as adeptness in data management and engineering. Worked across different industries, navigating through Retail, Technology Consulting, Finance, and Telecommunications sectors."
    },
    {
      
      title: "Fariha Majeed",
      subtitle: "Head Data Governance",
      description: "A data enthusiast with more than 12 years of experience in leading impactful projects in Data Strategy and Governance, Enterprise Data Warehousing, Big Data Platforms, Data Analytics, and Data Quality Consulting across esteemed organizations."
    },
    {
      
      title: "Bilal Ahmed",
      subtitle: "Head Software Development",
      description: "Experience Technology Leader and a Product Innovator with years of experience providing Leadership, Technology vision, Product Strategy, and agile product delivery. Extensive large-scale engineering/architecture experience, comfortable operating at all stages, from prefunding to complex turnround situations."
    },
   
  ];


  return (
    <main className=" mt-16 md:mt-24 bg-[#E5F3F4] py-14">
      <div data-aos="fade-up" className="px-4">
        <h1 className="font-inria-serif font-semibold  text-[36px] md:text-[48px] text-center text-black my-10" >Our Team </h1>
      </div>

      <div className="max-w-screen-2xl w-full mx-auto flex flex-wrap gap-y-12 justify-between items-center px-14 my-10">
  {items.map((item, index) => (
    <div data-aos="fade-down" className="w-96" key={index}>
      <div className="border-l-2 border-[#D9D9D9] px-3">
        <h1 className="text-[24px] font-semibold">{item.title}</h1>
        <h1 className="text-[16px] font-semibold py-1">{item.subtitle}</h1>
        <p className="text-[14px] text-[#7D7D7D] text-justify">{item.description}</p>
      </div>
    </div>
  ))}
</div>



    </main>
  );
}

export default Team;
