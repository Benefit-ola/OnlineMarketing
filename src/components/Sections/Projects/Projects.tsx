export default function ProjectCaseStudy() {
  return (
    <main className="relative min-h-screen flex mt-8 flex-col lg:flex-row overflow-hidden px-6 md:px-12 py-10">

      {/* Decorative Circle */}
      <div className="absolute w-[500px] h-[500px] border border-black/10 rounded-full top-[-100px] left-[-100px]" />

      {/* LEFT SIDE */}
      <section className="w-full lg:w-1/2 relative z-20 space-y-10">

        {/* Title Block */}
        <div className="inline-block bg-black text-white px-8 py-4 rounded-full">
          <h1 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">
            Case Study 2
          </h1>
          <p className="text-sm md:text-xl font-serif italic text-gray-300">
            Content Strategy
          </p>
        </div>

        {/* Industry Info */}
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold">
            <span className="text-gray-500">Industry:</span> Entertainment & Media
          </h2>

          <h2 className="text-2xl md:text-4xl font-bold">
            <span className="text-gray-500">Platform:</span> TikTok
          </h2>
        </div>

        {/* Mockups */}
        {/* <div className="flex gap-6 items-end mt-10">

          <img
            src="https://lh3.googleusercontent.com/aida/ADBb0ujiUpUJkVVPNohhOtgjQNDUEF3nsye1IdotWpH5A0BhaVhrsKEjZTpu-9bQ2HIUTHpZ4QOVbtqMtOHhlQcVIFC0dIbD3aLIQW2e_Ow5EeDLTbxwvX9GMKKWHTjhQ2D98AQj5YavhZFQGD4qe4Rih6Fbl_XJ5lSpcpmHvyBz5D6fRY9SFj2igwakT-z5cFUWBkxpEUwTh0EsF5ikfpEVue-TmCuylam1cn9Tmc9G0BOyDLZhLtaEpsTvwpUjOhJyca7OWLg1M7uptA"
            alt="Mockup 1"
            className="w-1/2 rounded-xl object-cover"
            style={{
              clipPath: "inset(43% 72% 0% 0%)",
              transform: "scale(2.5) translate(10%, 10%)",
            }}
          />

          <img
            src="https://lh3.googleusercontent.com/aida/ADBb0ujiUpUJkVVPNohhOtgjQNDUEF3nsye1IdotWpH5A0BhaVhrsKEjZTpu-9bQ2HIUTHpZ4QOVbtqMtOHhlQcVIFC0dIbD3aLIQW2e_Ow5EeDLTbxwvX9GMKKWHTjhQ2D98AQj5YavhZFQGD4qe4Rih6Fbl_XJ5lSpcpmHvyBz5D6fRY9SFj2igwakT-z5cFUWBkxpEUwTh0EsF5ikfpEVue-TmCuylam1cn9Tmc9G0BOyDLZhLtaEpsTvwpUjOhJyca7OWLg1M7uptA"
            alt="Mockup 2"
            className="w-1/2 rounded-xl object-cover"
            style={{
              clipPath: "inset(43% 18% 0% 55%)",
              transform: "scale(2.5) translate(-10%, 10%)",
            }}
          />

        </div> */}
      </section>

      {/* RIGHT SIDE */}
      <section className="w-full lg:w-1/2 relative z-20 mt-16 lg:mt-0 lg:pl-12">

       <div className="relative w-full">

  {/* BACKGROUND CIRCLE */}
  <div className="absolute w-[800px] h-[800px] bg-black rounded-full bottom-[-200px] right-[-150px] z-0" />

  {/* CONTENT (on top) */}
  <div className="relative z-10 text-white">

    {/* Headline */}
    <h3 className="text-2xl md:text-5xl font-bold mb-10">
      How I increased engagement by 120% for the 24housemedia blog brand ......
    </h3>

    {/* Goal */}
    <div className="mb-10">
      <h4 className="text-xl font-black uppercase mb-2">Goal</h4>
      <p className="text-white/80 leading-relaxed">
        The goal was to increase visibility and engagement by improving average post views,
        moving from low-performing content (300+ views) to consistent high-performing posts.
      </p>
    </div>

    {/* Execution */}
    <div>
      <h4 className="text-xl font-black uppercase mb-4">Execution</h4>

      <ul className="space-y-4 text-white/80">
        <li>• Rewrote headlines and captions to improve click-through rate</li>
        <li>• Converted blog content into reels, carousels, and quotes</li>
        <li>• Highlighted key insights to drive traffic back to the page</li>
        <li>• Posted at peak audience engagement times</li>
      </ul>
    </div>

  </div>

</div>
      </section>

    </main>
  );
}