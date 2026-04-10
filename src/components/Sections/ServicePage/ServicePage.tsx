import React from "react";
import image from "../../../assets/image.jpeg";

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#D1C7BD] font-serif text-[#1A1A1A] overflow-hidden">

      {/* Bottom Background */}
      <div className="absolute bottom-0 left-0 w-full h-1/4 md:h-1/3 bg-[#B8A89A] z-0" />

      {/* Decorative Circles (hide on mobile) */}
      <div className="hidden md:block absolute w-[400px] h-[400px] border border-black/20 rounded-full -left-20 top-20 opacity-30" />
      <div className="hidden md:block absolute w-[300px] h-[300px] border border-black/20 rounded-full -right-20 top-1/2 opacity-30" />

      {/* MAIN */}
      <main className="relative z-10 px-6 md:px-12 py-16 md:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">

          {/* LEFT SIDE */}
          <div className="lg:col-span-5 relative flex items-center justify-center">

            {/* Background blur */}
            <div className="absolute w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] md:w-[280px] md:h-[280px] bg-black/10 rounded-full blur-2xl" />

            {/* Image */}
            <img
              src={image}
              alt="services visual"
              className="relative w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] object-cover rounded-full"
            />

            {/* Accent */}
            <div className="absolute bottom-6 left-6 w-10 h-10 md:w-16 md:h-16 bg-black rounded-full" />
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-7 lg:pl-12 text-center lg:text-left">

            {/* TITLE */}
            <header className="mb-10 md:mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight uppercase">
                Why work with me?
                <span className="block text-lg sm:text-xl md:text-3xl font-normal mt-2">
                  (Services Overview)
                </span>
              </h1>
            </header>

            {/* SERVICES */}
            <div className="space-y-8 md:space-y-10 max-w-2xl mx-auto lg:mx-0">

              <Service title="Digital Marketing Strategy">
                I design custom growth strategies rooted in audience psychology,
                funnels, campaigns, and analytics.
              </Service>

              <Service title="Content Strategy & Direction">
                I build content systems that connect, convert, and scale through
                storytelling frameworks and structured content calendars.
              </Service>

              <Service title="Community Growth & Management">
                I create engagement systems, retention strategies, and loyal
                communities that drive long-term brand value.
              </Service>

              <Service title="Content Creation & Video Editing">
                I produce scroll-stopping visuals, reels, TikTok edits, and
                branded content designed to capture attention instantly.
              </Service>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

/* Reusable Service Component */
function Service({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="group cursor-pointer transition duration-300">

      <h2 className="text-base sm:text-lg md:text-xl font-bold flex items-center justify-center lg:justify-start transition group-hover:tracking-wide">
        <span className="w-2 h-2 bg-black rounded-full mr-3 group-hover:scale-125 transition" />
        {title}
      </h2>

      <p className="text-[#4A4A4A] ml-0 lg:ml-5 text-center lg:text-left leading-relaxed text-sm md:text-base mt-2 transition group-hover:text-black">
        {children}
      </p>

    </article>
  );
}