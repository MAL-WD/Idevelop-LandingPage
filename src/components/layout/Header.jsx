import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Button } from "../ui/button";

const navigationItems = [
  { label: "About", path: "/" },
  { label: "ID Magazine", path: "/" },
  { label: "ID Channels", path: "/channels" },
  { label: "More", path: "/" },
];

const MotionButton = motion(Button);

export const Header = () => {
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleJoinClick = () => {
    navigate("/join");
    setMenuOpen(false);
  };

  const handleNavClick = (item) => {
    if (item.label === "ID Channels") {
      navigate("/channels");
    } else {
      navigate("/");
    }
    setMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-[50] bg-white/80 backdrop-blur-lg"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-20 relative">
        <div className="h-20 flex items-center justify-between gap-6 relative">
          <Link to="/" className="flex items-center gap-3">
            <img src="/Logo.png" alt="IDevelop Logo" className="w-16 h-12 object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center h-10 px-6 bg-[#ffffffcc] rounded-[80px] backdrop-brightness-[100%] backdrop-blur-[4.5px] [-webkit-backdrop-filter:blur(4.5px)_brightness(100%)] border border-solid border-[#fde7d7]">
            <div className="flex items-center gap-6">
              {navigationItems.map((item, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleNavClick(item)}
                  className="flex items-center justify-center h-6 [font-family:'Noto_Sans_JP',Helvetica] font-light text-[#25282b] text-base tracking-[0.16px] leading-6 whitespace-nowrap hover:text-[#0066b2] transition-colors cursor-pointer"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </nav>

          {/* Desktop Join Button */}
          <div className="hidden md:flex items-center gap-3">
            {/* <div className="w-9 h-9 bg-[#f28c28] rounded-full" /> */}
            <MotionButton
              onClick={handleJoinClick}
              className="h-9 px-6 bg-[#0066b2] rounded-[80px] hover:bg-[#0052a3] transition-colors cursor-pointer"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
            >
              <span className="[font-family:'Noto_Sans_JP',Helvetica] font-light text-[#f8f9fb] text-base tracking-[0.16px] leading-6 whitespace-nowrap">
                Join Us
              </span>
            </MotionButton>
          </div>

          {/* Mobile Hamburger Menu */}
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex md:hidden flex-col gap-1.5 cursor-pointer z-50 p-2"
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              className="w-6 h-0.5 bg-[#25282b]"
              animate={menuOpen ? { rotate: 45, y: 16 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="w-6 h-0.5 bg-[#25282b]"
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="w-6 h-0.5 bg-[#25282b]"
              animate={menuOpen ? { rotate: -45, y: -16 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={menuOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="block md:hidden overflow-visible w-full -mx-6 sm:-mx-10 lg:-mx-20"
          style={{ pointerEvents: menuOpen ? "auto" : "none" }}
        >
          <div className="flex flex-col gap-4 pb-6 pt-4 border-t border-[#0066b2]/20 bg-white/95 backdrop-blur-lg px-6 sm:px-10 lg:px-20">
            {navigationItems.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => handleNavClick(item)}
                className="text-left px-4 py-2 [font-family:'Noto_Sans_JP',Helvetica] font-light text-[#25282b] text-base tracking-[0.16px] hover:text-[#0066b2] hover:bg-[#0066b2]/5 rounded-lg transition-colors"
                whileHover={{ x: 4 }}
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              onClick={handleJoinClick}
              className="mx-4 px-6 py-3 bg-[#0066b2] rounded-full text-white [font-family:'Noto_Sans_JP',Helvetica] font-light text-base tracking-[0.16px] hover:bg-[#0052a3] transition-colors w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </header>
  );
};
