import React from "react";
import logo from "../assets/logo/logo.png";
import slack from "../assets/vector/slack.png";
import fb from "../assets/vector/facebook.png";
import pay from "../assets/vector/paypal.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="max-w-screen-2xl w-full mx-auto">
      <div className="px-14">
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 justify-between items-center py-5 text-center md:text-left">
  <div>
    <img src={logo} alt="" />
  </div>
  <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 items-center md:gap-x-10  text-[#979797] text-[14px] cursor-pointer">
    <Link to="/">Insight</Link>
    <Link to="/services">Service</Link>
    <Link to="/about">About us</Link>
  </div>
</div>

        <hr className="bg-black h-1 my-5" />
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 justify-between items-center py-5 text-center md:text-left">
  <div>
    <h1 className="text-[#131126] text-[14px]">
      All rights reserved ® SentientAI.com | Terms and conditions apply!
    </h1>
  </div>
  <div className="flex items-center gap-10 text-[#979797] text-[14px] cursor-pointer justify-center md:justify-start">
    <img src={slack} alt="Slack" />
    <img src={fb} alt="Facebook" />
    <img src={pay} alt="Payment" />
  </div>
</div>

      </div>
    </footer>
  );
}

export default Footer;
