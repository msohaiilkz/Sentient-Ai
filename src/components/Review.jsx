import React from 'react'
import Slider from "react-slick";
// import { motion } from 'framer-motion'
import user from '../assets/vector/user.png'
import logo from '../assets/vector/logo.png'
import quotes from '../assets/vector/Quotes.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Review() {

  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  const card = [
    {
      logo: "Canvix"
    },
    {
      logo: "Canvix"
    },
    {
      logo: "Canvix"
    },

    {
      logo: "Canvix"
    },

    {
      logo: "Canvix"
    },

  ]


  return (
    <main className='max-w-screen-2xl w-full mx-auto' >

      <div className='md:p-16 p-4 md:mt-0 mt-14 '>
        <h1 data-aos="fade-right" className='md:text-[24px] tracking-[7px] uppercase'>Our Review </h1>
        <div className='flex justify-between items-center font-serif my-5'>
          <h1  data-aos="fade-left" className='text-3xl md:text-[64px] md:mt-0 mt-5 font-semibold font-inria'>What Our <span className='text-[#47DFDF]'>Client</span>  Says</h1>
        </div>

        <Slider {...settings}>
          {card.map((data, index) => (
            <div data-aos="fade-up" className='flex justify-between items-center flex-wrap  md:mt-10 mt-20  '>
              <div className=' p-4 h-fit w-100 ' key={index}>

                <div className='flex justify-between  items-center  md:space-y-0'>
                  <img src={user} alt="" />
                  <div className='flex gap-3 justify-center items-center border-2 border-black rounded-full px-3 py-2 font-serif'>
                    <img src={logo} alt="" />
                    <h1 className='text-3xl font-semibold font-inria '>{data.logo}</h1>
                  </div>
                </div>

                <div>
                  <img src={quotes} alt="" className='mt-[5rem]' />
                  <p className='text-[34px] leading-[38px] mb-10'>They tailor their solutions to our specific needs and goals.</p>
                </div>

                <div className='border-l-2 '>
                  <div className='p-3 '>
                  <h1 className='text-[24px]'>Jahan Melad</h1>
                  <p>Project Manager, Company Name <br /> New York City, New York.</p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </Slider>



      </div>

    </main>
  )
}

export default Review
