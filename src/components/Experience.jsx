import { motion } from 'framer-motion'
import React from 'react'
// import { FaArrowRightLong } from 'react-icons/fa6'


function Experience() {

  return (
    <main className='max-w-screen-2xl w-full mx-auto'>

      <div className='md:p-16 p-4'>
        <h1 data-aos="fade-right" className='text-[24px]'>— Our Experience </h1>

        <div data-aos="fade-left" className='rounded-[30px] bg-gradient-to-r from-[#47DFDF] via-[[#3DB7B7] to-[#D9D9D9] text-white   font-semibold py-8 mt-5'>
          <div className="text flex whitespace-nowrap  font-semibold overflow-hidden  font-serif ">
            <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ ease: 'linear', repeat: Infinity, duration: 10 }}
              className='text-[36px] flex font-inria '>-  Customer Experience   -  Sales & Growth  -  Risk & Fraud  -  Operational Efficiency</motion.h1>

            <motion.h1 initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ ease: 'linear', repeat: Infinity, duration: 10 }}
              className='text-[36px] flex font-inria  ps-3'>-  Customer Experience   -  Sales &   Growth  -  Risk & Fraud  -  Operational Efficiency</motion.h1>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Experience
