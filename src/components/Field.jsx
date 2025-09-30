import React from 'react';

function Field() {
  const repeat = [
    {
      no: "01",
      title: "Data & AI Strategy",
      description: "Data Strategy, Data Governance Framework, Data Architecture Roadmap, Talent and Data Culture Advisory."
    },
    {
      no: "02",
      title: "Data & AI Implementation ",
      description: "Business Use Cases, Data Migration, Data Engineering, Business Intelligence, Data Governance, Data Science, Reporting & Dashboardring, Data Factory Setup."
    },
    {
      no: "03",
      title: "AI Products",
      description: "Conversational Agents, Prediction & Prescription, Translation & Transcription, Text Analytics, Recommendations, Image & Video Analytics."
    },
    {
      no: "04",
      title: "Managed Services",
      description: "Proactive Monitoring, System & Application Maintenance, Staff Augmentation, Strategic Guidance."
    },
    {
      no: "05",
      title: "Digital Transformation",
      description: "Technology Modernization, Process Automation, Cybersecurity & Compliance, Enter Architecture Alignment."
    },
    {
      no: "06",
      title: "Sentient Talent Forage",
      description: "AI Elevate (Online Training Program), AI Masterclass "
    },

  ];

  return (
    <main data-aos="fade-up" className='bg-[#EEF0F2] rounded-t-3xl  py-2 lg:py-10 max-w-screen-2xl w-full mx-auto '>
      <div className='w-full grid grid-cols-1  lg:grid-cols-3 gap-5 md:px-16 px-4 mt-10'>
        {repeat &&
          repeat.map((item) => (
            <div className=' py-8 border-t-2 border-[#D9D9D9]' key={item.no}>
              <div>
                <p className='text-[#7D7D7D]'>{item.no}</p>
                <h1 className='text-[24px] pe-4'>{item.title}</h1>
              </div>

              <div className='mt-6 lg:mt-24'>
                <p className='md:text-[20px] text-sm leading-[29px]'>{item.description}</p>
              </div>
            </div>
          ))}
      </div>
    </main>
    
  //   <form className="my-10">
  //   <div className="lg:flex">
  //     <span className="lg:flex w-full">
  //       <h1 className="text-[31px] mt-5 w-fit">My name is </h1>
  //       <input
  //         required
  //         className="border-black border-b-2 bg-transparent w-full lg:w-fit"
  //         type="text"
  //         ________________________
  //       />
  //     </span>
  //     <span className="lg:flex w-full">
  //       <h1 className="text-[31px] mt-5 w-fit">and I’m interested in</h1>{" "}
  //       <input
  //         required
  //         className="border-black border-b-2 bg-transparent w-full lg:w-fit"
  //         type="text"
  //         ________________________
  //       />
  //     </span>
  //   </div>

  //   <div className="flex items-center gap-10 mt-5">
  //     <h1 className="text-[31px] ">My project budget</h1>
  //     <div className="flex flex-wrap gap-2 items-center font-serif text-center">
  //       <h1 className="w-32 text-[24px] rounded-full px-3 py-1 border font-inria border-black">
  //         $1-5K
  //       </h1>
  //       <h1 className="w-32 text-[24px] rounded-full px-3 py-1 border font-inria border-black">
  //         $5-10K
  //       </h1>
  //       <h1 className="w-32 text-[24px] rounded-full px-3 py-1 border font-inria border-black">
  //         $10-20K
  //       </h1>
  //       <h1 className="w-32 text-[24px] rounded-full px-3 py-1 border font-inria border-black">
  //         $20-50K
  //       </h1>
  //       <h1 className="w-32 text-[24px] rounded-full px-3 py-1 border font-inria border-black">
  //         {" > 50K"}
  //       </h1>
  //     </div>
  //   </div>

  //   <div>
  //     <h1 className="text-[31px] mt-5">
  //       Please, Contact me at
  //       <input
  //         required
  //         className="input border-black border-b-2 bg-transparent"
  //         type="text"
  //         ___________________________________
  //       />{" "}
  //     </h1>
  //     <h1 className="text-[31px] mt-5">
  //       Optionally, I’m sharing more{" "}
  //       <input
  //         required
  //         className=" input border-black border-b-2 bg-transparent"
  //         type="text"
  //         ___________________________________
  //       />{" "}
  //     </h1>
  //   </div>
  //   <div className="mt-8">
  //     <button
  //       type="submit"
  //       className="custom-button border rounded-full px-6 py-2 flex items-center cursor-pointer "
  //     >
  //       Send Request
  //       <FaArrowRightLong className="ms-4" />
  //     </button>
  //   </div>
  // </form>
  );
}

export default Field;
