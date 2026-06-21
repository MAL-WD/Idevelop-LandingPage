import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { gsap } from "gsap";
import { Button } from "../../components/ui/button";
import { AboutSection } from "./sections/AboutSection";
import { BlogSection } from "./sections/BlogSection";
import { CurriculumSection } from "./sections/CurriculumSection";
import { FaqsSection } from "./sections/FaqsSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { MethodologySection } from "./sections/MethodologySection";
import { OperationsSection } from "./sections/OperationsSection";
import { PathSection } from "./sections/PathSection";
import { TestimonialSection } from "./sections/TestimonialSection";

const navigationItems = [
  { label: "About", width: "w-[46.2px]" },
  { label: "ID Magazine", width: "w-[91.73px]" },
  { label: "ID Channels", width: "w-[90.73px]" },
  { label: "More", width: "w-[58.19px]" },
];

const MotionButton = motion(Button);

const ParallaxText = ({ children, baseVelocity = 100 }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const x = useTransform(baseX, (value) => `${wrap(-100, 0, value)}%`);
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="relative w-full overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap text-4xl sm:text-5xl font-light uppercase tracking-[0.4em] text-[#0f172a]"
        style={{ x }}
      >
        <span className="px-8">{children} </span>
        <span className="px-8">{children} </span>
        <span className="px-8">{children} </span>
        <span className="px-8">{children} </span>
      </motion.div>
    </div>
  );
};

const ScrollVelocitySection = () => (
  <section className="py-16 sm:py-24 font-mono">
    <div className="flex flex-col gap-8">
      <ParallaxText baseVelocity={-5}>
        ID Club • Web Development • Product Design • Community Builders
      </ParallaxText>
      <ParallaxText baseVelocity={5}>
        Learning • Mentorship • Innovation • Fullstack Craft
      </ParallaxText>
    </div>
  </section>
);

import { Header } from "../../components/layout/Header";

export const LandingPage = () => {

  return (
    <div className="bg-white w-full flex flex-col relative">
      <Header />


      <main className="w-full flex flex-col relative pt-24 sm:pt-28">
        <div className="w-full max-w-[1280px] mx-auto flex flex-col px-6 sm:px-10 lg:px-20">
          <HeroSection />
          <AboutSection />
          <PathSection />
          <TestimonialSection />
          <OperationsSection />
          {/* <CurriculumSection /> */}
          <ScrollVelocitySection />   
          {/* <MethodologySection /> */}
          {/* <BlogSection /> */}
          <FaqsSection />
        </div>
        <FooterSection />
      </main>
    </div>
  );
};
