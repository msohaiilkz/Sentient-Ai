import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Form from "../components/Form";
import Banner from "../components/Banner";
import serviceImage from "../assets/banner/ABOUT.png";
import AboutExp from "../components/AboutExp";
import Mission from "../components/Mission";
import OurExp from "../components/OurExp";
import Team from "../components/Team";


function About() {

  const paragraphs = [
    "SentientAi is at the forefront of artificial intelligence innovation, dedicated to developing advanced technologies that empower businesses to achieve more.",

  ];


  return (
    <main className="bg-[#F2F4F5] ">
      <Navbar />
      <Banner
        bgImage={serviceImage}
        heading="About Us"
        paragraphs={paragraphs} />
      <AboutExp />
      <Mission />
      <OurExp />
      <div className="relative">

        <Team />
       
          <Form />
       
      </div>

      <Footer />
    </main>
  );
}

export default About;
