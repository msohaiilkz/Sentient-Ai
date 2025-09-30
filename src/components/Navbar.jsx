import React, { useEffect, useState } from "react";
import logo from "../assets/logo/logo.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
    if (navItems[index].submenu) {
      setDropdownOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setDropdownOpen(false);
    setHoveredIndex(null);
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { name: "Insight", path: "/" },
    {
      name: "Services",
      path: "/services",
      submenu: [],
    },
    { name: "About us", path: "/about" },
    { name: "Contact", path: scrollToContact, hasIcon: true }, 
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed z-[999] py-5 px-14 w-full border-b-2 transition-all duration-300 ${
        isScrolled || isOpen
          ? "bg-white bg-opacity-50 backdrop-blur-md border border-gray-200"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-screen-2xl w-full mx-auto flex flex-col lg:flex-row justify-between items-center">
        <div className="flex justify-between items-center w-full lg:w-auto">
          <Link to="/" className="logo cursor-pointer">
            <img src={logo} alt="" />
          </Link>
          <button onClick={toggleMenu} className="lg:hidden">
            <FiMenu className="text-2xl" />
          </button>
        </div>
        <div
          className={`grid lg:block w-full lg:w-auto transition-all ease-out duration-700 ${
            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <ul
            className={`overflow-hidden md:overflow-visible links flex flex-col lg:flex-row gap-6 lg:gap-10 items-center cursor-pointer transition-all ${
              isOpen && "py-4"
            } lg:py-0`}
          >
            {navItems.map((item, index) => (
              <li
                key={index}
                className={`capitalize ${
                  index === 3
                    ? "border border-[#47DFDF] rounded-full px-8 py-3 text-[#47DFDF]"
                    : "relative"
                }`}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                {typeof item.path === 'function' ? (
                  <button onClick={item.path} className="flex items-center">
                    {item.name}
                    {item.hasIcon && <FaArrowRightLong className="ms-2" />} 
                  </button>
                ) : (
                  <Link to={item.path} className="flex items-center">
                    {item.name}
                    {index === 3 && <FaArrowRightLong className="ms-2" />} 
                  </Link>
                )}
              {item.submenu && dropdownOpen && hoveredIndex === index && (
  <div
    className="absolute  -right-[22rem] max-w-screen-2xl w-full mx-auto flex flex-wrap h-auto w-screen z-10"
    onMouseEnter={() => setDropdownOpen(true)}
    onMouseLeave={handleMouseLeave}
  >
    <div className="bg-[#EEF0F2] shadow-lg rounded-md w-full h-full p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Column 1: Heading */}
      <div className="text-start px-4 py-10 border-b-2 md:border-r-2 md:border-b-0">
        <p className="font-semibold text-[20px]">Our Service</p>
        <p className="text-[12px] mt-2">
          Empowering innovation with AI <br /> expertise.
        </p>
      </div>
      {/* Column 2: Services */}
      <div className="px-4 border-b-2 md:border-b-0 md:border-r-2">
        <h4 className="text-[14px]">Services</h4>
        <ul>
          <li className="hover:bg-gray-100">
            <Link
              to="/services#strategy"
              className="block py-2 w-full text-left text-[14px]"
            >
              <p>Data & AI Strategy</p>
              <p className="text-[12px] mt-1">
                Data & AI Strategy: Shape your AI roadmap.
              </p>
            </Link>
          </li>
          <li className="hover:bg-gray-100">
            <Link
              to="/services#efficient"
              className="block py-2 w-full text-left text-[14px]"
            >
              <p>AI Products</p>
              <p className="text-[12px] mt-1">
                AI Products: Innovative AI solutions.
              </p>
            </Link>
          </li>
          <li className="hover:bg-gray-100">
            <Link
              to="/services#scalable"
              className="block py-2 w-full text-left text-[14px]"
            >
              <p>Managed Services</p>
              <p className="text-[12px] mt-1">
                Managed Services: Reliable AI management.
              </p>
            </Link>
          </li>
        </ul>
      </div>
      {/* Column 3: Additional Options */}
      <div className="px-4">
        <ul className="mt-3">
          <li className="hover:bg-gray-100">
            <Link
              to="/services#innovative"
              className="block py-2 w-full text-left text-[14px]"
            >
              <p>Data & AI Implementation Services</p>
              <p className="text-[12px] mt-1">
                Data & AI Implementation Services: Seamless AI integration.
              </p>
            </Link>
          </li>
          <li className="hover:bg-gray-100">
            <Link
              to="/services#seamless"
              className="block py-2 w-full text-left text-[14px]"
            >
              <p>Digital Transformation</p>
              <p className="text-[12px] mt-1">
                Digital Transformation: Empowering digital growth.
              </p>
            </Link>
          </li>
          <li className="hover:bg-gray-100">
            <Link
              to="/services#cutting"
              className="block py-2 w-full text-left text-[14px]"
            >
              <p>Sentient Talent Forage</p>
              <p className="text-[12px] mt-1">
                Sentient Talent Forage: Access AI-driven talent.
              </p>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  </div>
)}

              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
