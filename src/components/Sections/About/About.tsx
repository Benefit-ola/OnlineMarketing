import React from "react";
import Container from "../../Container/Container";

export default function About() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#e6e0db]">

      <Container>
        <div className="relative min-h-screen flex items-end justify-center py-10">

          {/* FLOATING CIRCLES (UNCHANGED) */}
          <div className="absolute w-64 h-64 border border-pink-200 rounded-full left-[15%] bottom-[10%]" />
          <div className="absolute w-80 h-80 border border-neutral-300 rounded-full right-[5%] top-[10%]" />

          {/* 🔥 WRAPPER THAT CONTROLS BOTH BACKGROUND + CONTENT */}
          <div className="relative w-[70%] h-[80%] flex items-center justify-center">

            {/* BIG CURVED BACKGROUND */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#b7a89a] rounded-t-full z-0" />

            {/* CONTENT NOW STAYS INSIDE CIRCLE */}
            <div className="relative z-20 grid md:grid-cols-2 w-full items-center gap-10 px-6">

              {/* TEXT CONTENT */}
              <div className="text-center md:text-left max-w-xl">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#1f1f1f] mb-4">
                  ABOUT ME?
                </h2>

                <p className="font-semibold text-black/80 mb-6">
                  Strategist • Creator • Community Builder • Team Lead
                </p>

                <p className="text-sm md:text-base text-black/80 leading-relaxed">
                  I help brands grow by combining strategic thinking with hands-on execution.
                  My work sits at the intersection of digital marketing, content strategy,
                  community building, and storytelling.
                  <br /><br />
                  I design systems, lead teams, and create content that drives engagement,
                  retention, and conversions.
                </p>
              </div>

              {/* IMAGE */}
              {/* <div className="flex justify-center">
                <div className="w-[260px] h-[340px] rounded-[140px] overflow-hidden border border-black/10">
                  <img
                    src=""
                    alt="workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div> */}

            </div>
          </div>

          {/* RIGHT OVAL IMAGE (UNCHANGED POSITIONING) */}
          {/* <div className="absolute right-16 top-32 w-[260px] h-[340px] rounded-[140px] overflow-hidden border border-black/10 z-10">
            <img
              src=""
              alt="workspace"
              className="w-full h-full object-cover"
            />
          </div> */}

          {/* RIGHT ARROWS */}
          {/* <div className="absolute right-24 bottom-24 flex flex-col gap-3 z-10">
            <div className="w-6 h-6 border-l-2 border-b-2 rotate-45" />
            <div className="w-6 h-6 border-l-2 border-b-2 rotate-45" />
            <div className="w-6 h-6 border-l-2 border-b-2 rotate-45" />
          </div> */}

        </div>
      </Container>
    </section>
  );
}