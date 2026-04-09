import React from "react";
import BackgroundCircle from "../../BackgroungCircle/BackkgroungCircle";
import FloatingCircle from "../../FloatingCircle/FloatingCircle";
import Container from "../../Container/Container";
import IconButton from "../../IconButton/IconButton";
import { FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import HeroImg from "../../../assets/Hero.jpeg";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f3efe9]">

      {/* Decorative background circle */}
      <BackgroundCircle />

      {/* Floating decorative rings */}
      <FloatingCircle className="w-40 h-40 top-[18%] right-[12%] border-pink-200" />
      <FloatingCircle className="w-64 h-64 bottom-[0%] right-[0%] border-pink-100" />

      <Container>
        <div className="relative min-h-screen flex items-center justify-between gap-10">

          {/* LEFT CONTENT */}
          <div className="relative z-10 flex flex-col text-left max-w-xl">

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#1f1f1f] leading-tight tracking-tight">
              Joseph Riches
            </h1>

            <p className="text-lg md:text-2xl mt-3 text-[#1f1f1f] font-medium">
              Digital Marketer / Content Strategist
            </p>

            {/* Divider */}
            <div aria-hidden="true" className="flex items-center gap-3 mt-5">
              <div className="w-20 md:w-32 h-[1px] bg-black/70" />
              <div className="w-2 h-2 bg-black rounded-full" />
              <div className="w-20 md:w-32 h-[1px] bg-black/70" />
            </div>

            {/* Description */}
            <p className="mt-5 text-black/70 leading-relaxed text-sm md:text-base max-w-md">
              Driving brand growth through strategy, storytelling and
              high-performing content.
            </p>

            {/* Social icons */}
            <div className="flex gap-6 mt-10">
              <IconButton
                className="hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </IconButton>
              <IconButton
                className="hover:scale-110 transition-transform"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </IconButton>
              <IconButton
                className="hover:scale-110 transition-transform"
                aria-label="Phone"
              >
                <FaPhone size={18} />
              </IconButton>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative z-10 flex items-center justify-center">
            {/* Soft background circle instead of blur */}
            <div
              aria-hidden="true"
              className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] bg-[#d5c9bd] rounded-full"
            />
            <img
              src={HeroImg}
              alt="Joseph Riches"
              className="relative w-[300px] md:w-[380px] lg:w-[440px] object-cover"
            />
          </div>

        </div>

        {/* LEFT ARROWS — decorative, pointing left */}
        <div
          aria-hidden="true"
          className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-60 z-10"
        >
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-4 h-4 border-l-2 border-b-2 border-black rotate-[135deg]" />
          ))}
        </div>

      </Container>
    </section>
  );
}