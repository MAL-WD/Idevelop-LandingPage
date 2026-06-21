import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const topRowItems = [
  {
    id: "ID ST",
    label: "STARTUPS",
    leftPosition: "left-0",
  },
  {
    id: "ID RD",
    label: "Research & Development",
    leftPosition: "left-[388px]",
  },
  {
    id: "ID BR",
    label: "Patents",
    leftPosition: "left-[775px]",
  },
];

const bottomRowItems = [
  {
    id: "ID HC",
    label: "Healthcare",
    leftPosition: "left-0",
  },
  {
    id: "ID ES",
    label: "Embedded Systems",
    leftPosition: "left-[146px]",
  },
  {
    id: "ID CS",
    label: "Cyber Security",
    leftPosition: "left-[291px]",
  },
  {
    id: "ID SR",
    label: "Scientific Research",
    leftPosition: "left-[437px]",
  },
  {
    id: "ID AI",
    label: "Artificial Inteligence",
    leftPosition: "left-[583px]",
  },
  {
    id: "ID SF",
    label: "Smart Framing",
    leftPosition: "left-[729px]",
  },
  {
    id: "ID SC",
    label: "Smart Cities",
    leftPosition: "left-[874px]",
  },
];

export const OperationsSection = () => {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const linesRef = useRef([]);
  const topItemsRef = useRef([]);
  const bottomItemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const topItems = containerRef.current.querySelectorAll('[data-row="top"]');
      const bottomItems = containerRef.current.querySelectorAll('[data-row="bottom"]');
      const lines = containerRef.current.querySelectorAll('[data-line]');

      // Animate top items
      gsap.from(topItems, {
        opacity: 0,
        scale: 0.5,
        y: -30,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate bottom items
      gsap.from(bottomItems, {
        opacity: 0,
        scale: 0.5,
        y: 30,
        duration: 1,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate logo (slower)
      gsap.from(logoRef.current, {
        opacity: 0,
        scale: 0,
        rotation: 360,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate wavy lines with a smooth draw effect (faster)
      gsap.fromTo(
        lines,
        {
          strokeDashoffset: 1000,
          opacity: 0,
        },
        {
          strokeDashoffset: 0,
          opacity: 0.6,
          duration: 1.2,
          stagger: 0.1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full flex items-center py-20 bg-white px-4 sm:px-6 md:px-10">
      <div className="container mx-auto w-full">
        <div className="w-full mx-auto relative" ref={containerRef}>
          {/* SVG Wavy Lines Layer */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none" 
            style={{ zIndex: 0 }}
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            
            {/* Wavy lines to top row items */}
            {topRowItems.map((_, index) => {
              const x2 = (index + 1) * (1000 / (topRowItems.length + 1));
              
              // Check if this is the middle item (vertical alignment)
              const isMiddle = index === Math.floor(topRowItems.length / 2);
              
              if (isMiddle) {
                // Straight vertical line
                return (
                  <line
                    key={`line-top-${index}`}
                    data-line
                    x1="500"
                    y1="500"
                    x2="500"
                    y2="150"
                    stroke="#0066b2"
                    strokeWidth="4"
                    strokeDasharray="1000"
                    strokeDashoffset="0"
                    opacity="0.8"
                    strokeLinecap="round"
                  />
                );
              } else {
                // Regular curved lines for non-vertical items
                const cp1x = 500 + (x2 - 500) * 0.3;
                const cp1y = 500 - 200;
                const cp2x = 500 + (x2 - 500) * 0.7;
                const cp2y = 150 - 50;
                
                return (
                  <path
                    key={`line-top-${index}`}
                    data-line
                    d={`M 500 500 C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} 150`}
                    fill="none"
                    stroke="#0066b2"
                    strokeWidth="3"
                    strokeDasharray="1000"
                    strokeDashoffset="0"
                    opacity="0.6"
                    strokeLinecap="round"
                    filter="url(#glow)"
                  />
                );
              }
            })}
            
            {/* Wavy lines to bottom row items */}
            {bottomRowItems.map((_, index) => {
              const x2 = (index + 1) * (1000 / (bottomRowItems.length + 1));
              
              // Check if this is the middle item (vertical alignment)
              const isMiddle = index === Math.floor(bottomRowItems.length / 2);
              
              if (isMiddle) {
                // Straight vertical line
                return (
                  <line
                    key={`line-bottom-${index}`}
                    data-line
                    x1="500"
                    y1="500"
                    x2="500"
                    y2="850"
                    stroke="#0066b2"
                    strokeWidth="4"
                    strokeDasharray="1000"
                    strokeDashoffset="0"
                    opacity="0.8"
                    strokeLinecap="round"
                  />
                );
              } else {
                // Regular curved lines for non-vertical items
                const cp1x = 500 + (x2 - 500) * 0.3;
                const cp1y = 500 + 200;
                const cp2x = 500 + (x2 - 500) * 0.7;
                const cp2y = 850 + 50;
                
                return (
                  <path
                    key={`line-bottom-${index}`}
                    data-line
                    d={`M 500 500 C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} 850`}
                    fill="none"
                    stroke="#0066b2"
                    strokeWidth="3"
                    strokeDasharray="1000"
                    strokeDashoffset="0"
                    opacity="0.6"
                    strokeLinecap="round"
                    filter="url(#glow)"
                  />
                );
              }
            })}
          </svg>

          {/* Top Row */}
          <div className="flex flex-wrap gap-4 mb-8 justify-center relative z-10">
            {topRowItems.map((item, index) => (
              <div
                key={`top-${index}`}
                ref={(el) => (topItemsRef.current[index] = el)}
                data-row="top"
                className="flex-1 min-w-[140px] max-w-xs h-[65px] bg-[#0066b2] rounded-full flex items-center justify-center px-4 hover:bg-[#0052a3] transition-colors shadow-lg"
              >
                <div className="text-center">
                  <div className="font-semibold text-white text-xs sm:text-sm">
                    {item.id}
                  </div>
                  <div className="text-white/80 text-xs leading-tight line-clamp-2">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center Logo */}
          <div className="flex justify-center mb-8 relative z-10">
            <div
              ref={logoRef}
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white shadow-2xl flex items-center justify-center p-4 border-4 border-[#0066b2]"
            >
              <img 
                src="/Logo.png" 
                alt="IDevelop Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-wrap gap-3 justify-center relative z-10">
            {bottomRowItems.map((item, index) => (
              <div
                key={`bottom-${index}`}
                ref={(el) => (bottomItemsRef.current[index] = el)}
                data-row="bottom"
                className="flex-1 min-w-[110px] max-w-xs h-[60px] bg-[#0066b2] rounded-full flex items-center justify-center px-3 hover:bg-[#0052a3] transition-colors shadow-lg"
              >
                <div className="text-center">
                  <div className="font-semibold text-white text-xs">
                    {item.id}
                  </div>
                  <div className="text-white/80 text-xs leading-tight line-clamp-2">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
