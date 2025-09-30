import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";

function Form() {
  const [selected, setSelected] = useState(null);

  const handleClick = (index) => {
    setSelected(index);
  };

  const buttonClass = (index) =>
    `w-32 text-[24px] rounded-full px-3 py-1 border-2 border-black font-inria transition-all duration-200 ${selected === index ? "border-black bg-black text-white " : " hover:bg-black hover:text-white"
    } `;

  return (
    <main id="contact" className="max-w-screen-2xl w-full mx-auto">
      <div className="md:p-16 p-4">
        <div data-aos="fade-down" className="font-serif">
          <h1 className="text-[40px] sm:text-[64px] font-inria leading-[63px]">
            Hey! We are <span className="text-[#7D7D7D]">ready</span> <br />
            to <span className="text-gradient"> consult you_</span>
          </h1>
        </div>

        <form data-aos="fade-up" className="my-8">
          <div className="flex flex-wrap">
            <label
              htmlFor="name"
              className="text-[20px] md:text-[31px] mt-5 w-full md:w-auto"
            >
              My name is
            </label>{" "}
            <input
              id="name"
              required
              className="text-[20px] md:text-[31px] border-black border-b-2 bg-transparent w-full md:w-auto md:ml-2 p-0"

              type="text"
              ________________________
            />
            <label
              htmlFor="interest"
              className="text-[20px] md:text-[31px] mt-5 w-full md:w-auto"
            >
              and I’m interested in{" "}
            </label>
            <input
              required
              id="interest"
              className="text-[20px] md:text-[31px] border-black border-b-2 bg-transparent w-full md:w-auto md:ml-2 p-0"
              type="text"
              ________________________
            />{" "}
          </div>

          <div className="md:flex space-y-4 md:space-y-2 items-center gap-10 mt-5">
            <h1 className="text-[20px] md:text-[31px]">My project budget</h1>
            <div className="flex flex-wrap gap-2 items-center font-inria-serif  text-center">
              <button type="button" className={buttonClass(1)} onClick={() => handleClick(1)}>
                $1-5K
              </button>
              <button type="button" className={buttonClass(2)} onClick={() => handleClick(2)}>
                $5-10K
              </button>
              <button type="button" className={buttonClass(3)} onClick={() => handleClick(3)}>
                $10-20K
              </button>
              <button type="button" className={buttonClass(4)} onClick={() => handleClick(4)}>
                $20-50K
              </button>
              <button type="button" className={buttonClass(5)} onClick={() => handleClick(5)}>
                {"> 50K"}
              </button>
            </div>
          </div>

          <div className="mt-4 md:mt-5 flex flex-wrap ">
            <label
              htmlFor="contact"
              className="text-[20px] md:text-[31px] mt-5 "
            >
              Please, Contact me at
            </label>
            <input
              required
              id="contact"
              className="text-[20px] md:text-[31px] border-black border-b-2 bg-transparent flex-grow "
              type="text"
              __________________________________________________________
            />{" "}

          </div>

          <div className="mt-4 md:mt-5 flex flex-wrap items-center">
            <label htmlFor="more" className="text-[20px] md:text-[31px] mt-5 mr-2">
              Optionally, I’m sharing more{" "}
            </label>
            <input
              required
              id="more"
              className="text-[20px] md:text-[31px] border-black border-b-2 bg-transparent flex-grow"
              type="text"

            />
          </div>


          <div className="mt-8">
            <button className="custom-button border rounded-full text-lg px-6   py-3 flex items-center cursor-pointer">
              Send Request
              <FaArrowRightLong className="ms-4" />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Form;
