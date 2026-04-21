import React from "react";
import { motion } from "framer-motion";

import BackgroundCircle from "../../BackgroungCircle/BackkgroungCircle";
import FloatingCircle from "../../FloatingCircle/FloatingCircle";
import Container from "../../Container/Container";

import {
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
  FaTelegramPlane,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import HeroImg from "../../../assets/Hero.jpeg";

const iconVariants = {
  hover: {
    scale: 1.2,
    y: -5,
    filter: "drop-shadow(0px 0px 10px rgba(0,0,0,0.25))",
  },
};

export default function Contact() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#e6e0db]">

      {/* Background */}
      <BackgroundCircle />

      {/* Floating circles */}
      <FloatingCircle className="w-40 h-40 top-[18%] right-[12%] border-pink-200" />
      <FloatingCircle className="w-64 h-64 bottom-[0%] right-[0%] border-pink-100" />

      <Container>
        <div className="relative min-h-screen flex items-center justify-between gap-10">

          {/* LEFT CONTENT */}
          <div className="relative z-10 flex flex-col text-left max-w-xl">

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#1f1f1f] leading-tight tracking-tight">
              Let's build
            </h1>

            <p className="text-lg md:text-2xl text-[#1f1f1f] font-medium mt-1">
              Together.
            </p>

            {/* Divider */}
            <div className="flex items-center gap-3 mt-5">
              <div className="w-20 md:w-32 h-[1px] bg-black/70" />
              <div className="w-2 h-2 bg-black rounded-full" />
              <div className="w-20 md:w-32 h-[1px] bg-black/70" />
            </div>

            {/* Description */}
            <p className="mt-5 text-black/70 leading-relaxed text-sm md:text-base max-w-md">
              If you're looking for someone who brings creativity, structure,
              and results — let's talk.
            </p>

            {/* SOCIAL ICONS (ANIMATED DOCK) */}
            <div className="mt-8">
              <p className="text-sm font-medium text-black/50 uppercase tracking-widest mb-3">
                Reach me
              </p>

              <div className="flex items-center gap-5">

                <motion.a
                  href="https://wa.me/234XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={iconVariants}
                  whileHover="hover"
                  className="text-green-500"
                >
                  <FaWhatsapp className="w-8 h-8" />
                </motion.a>

                <motion.a
                  href="https://instagram.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={iconVariants}
                  whileHover="hover"
                  className="text-pink-500"
                >
                  <FaInstagram className="w-8 h-8" />
                </motion.a>

                <motion.a
                  href="https://tiktok.com/@yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={iconVariants}
                  whileHover="hover"
                  className="text-black"
                >
                  <FaTiktok className="w-8 h-8" />
                </motion.a>

                <motion.a
                  href="mailto:youremail@gmail.com"
                  variants={iconVariants}
                  whileHover="hover"
                  className="text-red-500"
                >
                  <MdEmail className="w-8 h-8" />
                </motion.a>

                <motion.a
                  href="https://t.me/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={iconVariants}
                  whileHover="hover"
                  className="text-sky-500"
                >
                  <FaTelegramPlane className="w-8 h-8" />
                </motion.a>

              </div>

              <p className="text-lg text-black/45 mt-3">
                Click an icon to go straight to my pages.
              </p>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative z-10 flex items-center justify-center">
            <div className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] bg-[#d5c9bd] rounded-full" />
            {/* <img
              src={HeroImg}
              alt="Contact"
              className="relative w-[300px] md:w-[380px] lg:w-[440px] object-cover drop-shadow-md"
            /> */}
          </div>

        </div>

        {/* LEFT ARROWS */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-60 z-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-4 h-4 border-l-2 border-b-2 border-black rotate-[135deg]"
            />
          ))}
        </div>

      </Container>
    </section>
  );
}