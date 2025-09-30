import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import LandingPage from "../components/LandingPage";

import AboutUs from "../components/AboutUs";
import WhyWe from "../components/WhyWe";
import Cards from "../components/Cards";
import Offer from "../components/Offer";
import Field from "../components/Field";
import Experience from "../components/Experience";
import Review from "../components/Review";
import Form from "../components/Form";
import Footer from "../components/Footer";

function App() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
    });
  }, []);
  return (
    <>
      <main className="bg-[#EEF0F2] ">
        <div className=" z-16">
          <Navbar />
        </div>
        <LandingPage />
        <AboutUs />
        <WhyWe />
        <Cards />
        <Offer />
        <Field />
        <Experience />
        <Review />
        <Form />
        <Footer />
      </main>
    </>
  );
}

export default App;
