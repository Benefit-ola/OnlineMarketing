import WorkExperience from "../../pages/WorkExperience/WorkExperience";

type Props = {
  title: string;
  subtitle: string;
  industry: string;
  platform: string;
  headline: string;
  goal: string;
  execution: string[];
};

export default function Projects({
  title,
  subtitle,
  industry,
  platform,
  headline,
  goal,
  execution,
}: Props) {
  return (
    
    <main className="relative min-h-screen flex mt-8 flex-col lg:flex-row overflow-hidden px-6 md:px-12 py-10">
      <WorkExperience/>

      {/* Decorative Circle */}
      <div className="absolute w-[500px] h-[500px] border border-black/10 rounded-full top-[-100px] left-[-100px]" />

      {/* LEFT */}
      <section className="w-full lg:w-1/2 relative z-20 space-y-10">

        {/* Title */}
        <div className="inline-block bg-black text-white px-8 py-4 rounded-full">
          <h1 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight">
            {title}
          </h1>
          <p className="text-sm md:text-xl font-serif italic text-gray-300">
            {subtitle}
          </p>
        </div>

        {/* Info */}
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold">
            <span className="text-gray-500">Industry:</span> {industry}
          </h2>

          <h2 className="text-2xl md:text-4xl font-bold">
            <span className="text-gray-500">Platform:</span> {platform}
          </h2>
        </div>
      </section>

      {/* RIGHT */}
      <section className="w-full lg:w-1/2 relative z-20 mt-16 lg:mt-0 lg:pl-12">

        <div className="relative w-full">

          {/* Background Circle */}
          <div className="absolute w-[800px] h-[800px] bg-black rounded-full bottom-[-200px] right-[-150px] z-0" />

          {/* Content */}
          <div className="relative z-10 text-white">

            <h3 className="text-2xl md:text-4xl font-bold mb-10">
              {headline}
            </h3>

            <div className="mb-10">
              <h4 className="text-xl font-black uppercase mb-2">Goal</h4>
              <p className="text-white/80 leading-relaxed">{goal}</p>
            </div>

            <div>
              <h4 className="text-xl font-black uppercase mb-4">Execution</h4>

              {/* <ul className="space-y-4 text-white/80">
                {execution.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul> */}
              {execution?.length > 0 && (
  <ul className="space-y-4 text-white/80">
    {execution.map((item, i) => (
      <li key={i}>• {item}</li>
    ))}
  </ul>
)}
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}