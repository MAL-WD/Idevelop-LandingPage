import React from "react";
import { motion } from "framer-motion";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

const socialMediaLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/IDevelopClub",
    color: "bg-[#1877F2]", // Standard Facebook Blue
  },
  {
    name: "Youtube",
    url: "https://www.youtube.com/channel/UCOy62Ds4jMZasjrnvd6Z0wg",
    color: "bg-[#FF0000]", // YouTube Red
  },
];

export const FooterSection = () => {
  return (
    <footer className="bg-[#0066b2] py-16 text-white w-full">
      <div className="mx-auto flex w-full flex-col gap-12 px-6 md:px-10 lg:px-20">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Section */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
              <img src="/Logo.png" alt="IDevelop Logo" className="w-16 h-12 object-contain brightness-0 invert" />
              <h2 className="text-2xl font-bold tracking-tight [font-family:'IBM_Plex_Sans',Helvetica]">
                IDevelop Club
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#cfe1f3] [font-family:'Noto_Sans_JP',Helvetica] max-w-xs">
              Empowering students to innovate and build the future through technology, research, and community collaboration.
            </p>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold [font-family:'IBM_Plex_Sans',Helvetica]">
              Contact & Address
            </h3>
            <div className="flex flex-col gap-4 text-sm text-[#cfe1f3] [font-family:'Noto_Sans_JP',Helvetica]">
              <div className="flex items-start gap-3">
                <span className="font-semibold text-white">Address:</span>
                <span>Bechar, Algeria, Africa</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold text-white">Email:</span>
                <a href="mailto:Contact@IDevelop.Club" className="hover:text-white transition-colors">
                  Contact@IDevelop.Club
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold text-white">Phone:</span>
                <span>+213 673 936 944</span>
              </div>
            </div>
          </motion.div>

          {/* Social Section */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold [font-family:'IBM_Plex_Sans',Helvetica]">
              Follow us
            </h3>
            <div className="flex flex-wrap gap-4">
              {socialMediaLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full bg-white/10 p-2 pr-5 transition hover:bg-white/20"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${social.color}`}
                  >
                    <span className="text-white font-bold">{social.name[0]}</span>
                  </span>
                  <span className="text-sm font-medium [font-family:'Noto_Sans_JP',Helvetica]">
                    {social.name}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/20 pt-8 text-xs text-[#cfe1f3] [font-family:'Noto_Sans_JP',Helvetica] md:flex-row md:items-center md:justify-between">
          <span>© 2026 IDevelop Club. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
