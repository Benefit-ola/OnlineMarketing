import React from "react";
import Container from "../../Container/Container";
import image from "../../../assets/image.jpeg";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-[#e6e0db] py-16 md:py-20">

      <Container>
        <div className="relative flex items-center justify-center">

          {/* Decorative circles (hide on small screens) */}
          <div className="hidden md:block absolute w-64 h-64 border border-pink-200 rounded-full left-[10%] bottom-[10%]" />
          <div className="hidden md:block absolute w-80 h-80 border border-neutral-300 rounded-full right-[5%] top-[10%]" />

          {/* WRAPPER */}
          <div className="relative w-full max-w-5xl flex items-center justify-center">

            {/* Curved background */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[75%] md:h-[80%] bg-[#b7a89a] rounded-t-[200px] md:rounded-t-full z-0" />

            {/* CONTENT */}
            <div className="relative z-20 flex items-center gap-6 md:gap-10 px-4 sm:px-6 py-12 md:py-20">

              {/* IMAGE (always left) */}
              <div className="flex-shrink-0">
                <div className="w-[120px] h-[200px] sm:w-[160px] sm:h-[220px] md:w-[260px] md:h-[340px] rounded-[80px] md:rounded-[140px] overflow-hidden border border-black/10">
                  <img
                    src={image}
                    alt="workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-left mt-10 max-w-md md:max-w-xl">
                <h2 className="text-2xl sm:text-3xl md:text-6xl font-serif font-bold text-[#1f1f1f] mb-3 md:mb-4 leading-tight">
                  ABOUT ME?
                </h2>

                <p className="font-extrabold text-black/80 mb-3 md:mb-6 text-lg sm:text-sm md:text-lg leading-snug">
                  Strategist • Creator • Community Builder • Team Lead
                </p>

                <p className="text-sm sm:text-sm md:text-sm text-black/80 leading-relaxed">
                  I help brands grow by combining strategic thinking with hands-on execution.
                  My work sits at the intersection of digital marketing, content strategy,
                  community building, and storytelling.
                  <br /><br />
                  I design systems, lead teams, and create content that drives engagement,
                  retention, and conversions.
                </p>
              </div>

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}