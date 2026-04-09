import React from "react";

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[#D1C7BD] font-serif text-[#1A1A1A] overflow-x-hidden">

      {/* Split Background */}
      <div className="absolute inset-0 z-0 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[35%] after:bg-[#B8A89A]" />

      {/* Decorative Circles */}
      <div className="absolute w-[400px] h-[400px] border border-black/20 rounded-full -left-20 top-20 opacity-40" />
      <div className="absolute w-[300px] h-[300px] border border-black/20 rounded-full -right-20 top-1/2 opacity-40" />

     
    

      {/* MAIN */}
      <main className="relative z-10 flex items-center px-6 md:px-12 pb-12">

        <div className="grid grid-cols-12 gap-8 items-start w-full">

          {/* LEFT SIDE */}
          <div className="col-span-12 lg:col-span-5 relative">

            <img
              src="https://lh3.googleusercontent.com/aida/ADBb0ujDJkpFKnCSY3graMjzd9Z-pmVanXRKiIw737iDLg4GeQ4Fi9l0BJMv2rgctXhAmkj5neYnsO1vFuHkIeCU4VHAdAcWBGPeWEsKxhDsXKDm6pxxgIDb249vyjxQPq1L_jRk7hXj0Pdzq_lGMx8bp1Wey3k74i1RRrkzkDANEXwJtebdUyTvelarZmsObKkz1wc_9jr0blHFThWJpaXSomdSvVwpE8IKYuCqOBtJ45hG9uY01EGD9gZ-WShvS8TG4OatLN1ifAAbGw"
              alt="Services"
              className="relative z-20 w-full border border-white/20 shadow-2xl"
            />

            {/* black circle */}
            <div className="absolute -left-6 bottom-10 w-16 h-16 bg-[#1A1A1A] rounded-full z-30" />

            {/* arrows */}
            <div className="absolute -right-6 -bottom-12 flex flex-col space-y-1 z-30">
              <div className="w-10 h-6 bg-white/40 clip-triangle rotate-180" />
              <div className="w-10 h-6 bg-white/40 clip-triangle rotate-180" />
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-span-12 lg:col-span-7 lg:pl-12 pt-8 lg:pt-0">

            {/* TITLE */}
            <header className="mb-10">
              <h1 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tighter uppercase max-w-2xl">
                Why work with me?{" "}
                <span className="text-4xl md:text-6xl font-normal block">
                  (Services Overview)
                </span>
              </h1>
            </header>

            {/* SERVICES */}
            <div className="space-y-8 max-w-2xl">

              <Service title="Digital Marketing Strategy">
                I design custom growth strategies rooted in audience psychology,
                funnels, campaigns, and analytics.
              </Service>

              <Service title="Content Strategy & Direction">
                I build content systems that connect, convert, and compound through
                storytelling frameworks and calendars.
              </Service>

              <Service title="Community Growth & Management">
                I create engagement systems, retention strategies, and loyal communities.
              </Service>

              <Service title="Content Creation & Video Editing">
                I produce scroll-stopping visuals, reels, TikTok edits, and branded content.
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
    <article>
      <h2 className="text-lg font-bold flex items-center">
        <span className="w-2 h-2 bg-black rounded-full mr-3" />
        {title}
      </h2>
      <p className="text-[#4A4A4A] ml-5 leading-relaxed text-sm md:text-base">
        {children}
      </p>
    </article>
  );
}