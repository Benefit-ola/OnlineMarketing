import React from "react";

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#D1C7BD] font-serif text-[#1A1A1A] overflow-hidden">

      {/* Bottom Background Layer */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-[#B8A89A] z-0" />

      {/* Decorative Circles */}
      <div className="absolute w-[400px] h-[400px] border border-black/20 rounded-full -left-20 top-20 opacity-30" />
      <div className="absolute w-[300px] h-[300px] border border-black/20 rounded-full -right-20 top-1/2 opacity-30" />

      {/* MAIN */}
      <main className="relative z-10 flex items-center px-6 md:px-12 py-20">

        <div className="grid grid-cols-12 gap-10 items-start w-full">

          {/* LEFT SIDE */}
          <div className="col-span-12 lg:col-span-5 relative flex items-center justify-center">

            {/* Placeholder visual (since image is removed) */}
            <div className="w-[280px] h-[280px] bg-black/10 rounded-full blur-2xl" />

            {/* black accent */}
            <div className="absolute bottom-10 left-6 w-16 h-16 bg-black rounded-full" />

          </div>

          {/* RIGHT SIDE */}
          <div className="col-span-12 lg:col-span-7 lg:pl-12">

            {/* TITLE */}
            <header className="mb-12">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight uppercase">
                Why work with me?
                <span className="block text-2xl md:text-4xl font-normal mt-2">
                  (Services Overview)
                </span>
              </h1>
            </header>

            {/* SERVICES */}
            <div className="space-y-10 max-w-2xl">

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

/* 🔥 Reusable Service Component */
function Service({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="group cursor-pointer transition duration-300">

      <h2 className="text-lg md:text-xl font-bold flex items-center transition group-hover:tracking-wide">
        <span className="w-2 h-2 bg-black rounded-full mr-3 group-hover:scale-125 transition" />
        {title}
      </h2>

      <p className="text-[#4A4A4A] ml-5 leading-relaxed text-sm md:text-base mt-2 transition group-hover:text-black">
        {children}
      </p>

    </article>
  );
}