import React from "react";
import { motion } from "framer-motion";
import { FooterSection } from "../LandingPage/sections/FooterSection";
import { Header } from "../../components/layout/Header";

const videos = [
  {
    id: "1",
    title: "ID JOURNEY FIRST EDITION 2023 1idj23",
    description: "Highlights and key moments from the first edition of ID JOURNEY.",
    youtubeId: "fOwkAlgKgaw"
  },
  {
    id: "2",
    title: "IDevelop Club First Meetup",
    description: "Capturing the energy and collaboration of our very first gathering.",
    youtubeId: "KJ12q2PEW5A"
  },
  {
    id: "3",
    title: "IDevelop Community Highlights",
    description: "A showcase of the projects and people driving innovation in our club.",
    youtubeId: "HMth6fnY04M"
  }
];

export const ChannelsPage = () => {
  return (
    <div className="bg-white w-full flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-32 pb-24">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16 px-6 md:px-12 lg:px-20">
          <header className="flex flex-col gap-6">
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#25282b] [font-family:'IBM_Plex_Sans',Helvetica]"
              initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              ID Channels
            </motion.h1>
            <motion.p 
              className="max-w-2xl text-lg text-[#25282b]/70 [font-family:'Noto_Sans_JP',Helvetica]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Explore our collection of workshops, event highlights, and tech deep-dives directly from the IDevelop community.
            </motion.p>
          </header>

          <section className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                className="group flex flex-col gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-lg">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-[#25282b] [font-family:'IBM_Plex_Sans',Helvetica] group-hover:text-[#0066b2] transition-colors leading-tight">
                    {video.title}
                  </h3>
                  <p className="text-sm text-[#25282b]/60 line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </section>

          <motion.div 
            className="flex justify-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a 
              href="https://www.youtube.com/channel/UCOy62Ds4jMZasjrnvd6Z0wg" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0066b2] px-8 py-3 text-[#0066b2] font-bold hover:bg-[#0066b2] hover:text-white transition-all transform hover:scale-105"
            >
              Visit our YouTube Channel
            </a>
          </motion.div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
};
