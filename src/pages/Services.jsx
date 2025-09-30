import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Marque from "../components/Marque";
import BusinessTransform from "../components/BusinessTransform";
import Form from "../components/Form";
import Banner from "../components/Banner";
import serviceImage from "../assets/banner/service.png";
import vector1 from '../assets/vector/Vector 2.png';
import vector2 from '../assets/vector/Vector 3.png';      

function Service() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
    });
  }, []);

  const paragraphs = [
    "At SentientAi, we harness the power of artificial intelligence to",
    "create innovative solutions that drive business transformation.",
  ];

  return (
    <main className="bg-[#F2F4F5] ">
      <Navbar />
      <Banner 
      bgImage={serviceImage}
      heading="Our Services"
      paragraphs={paragraphs} />

      <Marque />
      <BusinessTransform  />
      <div className="absolute -mt-24 lg:-mt-36 flex justify-center w-full">
          <img src={vector1} alt="" className="w-full h-auto" />
        </div>

        <div className="absolute -mt-20 lg:-mt-24  flex justify-center w-full">
          <img src={vector2} alt="" className="w-full h-auto" />
        </div>
        <div className="mt-6 lg:mt-40">
          <Form />
        </div>
      <Footer />
    </main>
  );
}

export default Service;
