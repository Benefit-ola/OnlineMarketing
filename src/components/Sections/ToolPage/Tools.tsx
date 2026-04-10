import lans from "../../../assets/lans.jpg";
import meta from "../../../assets/meta.png";
import canva from "../../../assets/canva.png";
import capcut from "../../../assets/capcut.png";
import notion from "../../../assets/notion.png";
import google from "../../../assets/google.png";
import instagram from "../../../assets/instagram.jpg";
import tiktok from "../../../assets/tiktok.jpg";

export default function Tools() {
  const tools = [
    {
      title: "Through my lens",
      category: "Camera Gear",
      img: lans,
    },
    {
      title: "Meta Suite",
      category: "Management",
      img: meta,
    },
    {
      title: "Canva",
      category: "Visual Design",
      img: canva,
    },
    {
      title: "Capcut",
      category: "Video Editor",
      img: capcut,
    },
    {
      title: "Notion Planner",
      category: "Organization",
      img: notion,
    },
    {
      title: "Google Workspace",
      category: "Productivity",
      img: google,
    },
    {
      title: "Microsoft Copilot",
      category: "AI Assistant",
      img: instagram,
    },
    {
      title: "TikTok Analytics",
      category: "Insights",
      img: tiktok,
    },
  ];

  return (
    <main className="pt-32 pb-24 px-6 md:px-16 bg-[#F5F2F0] max-w-screen-2xl mx-auto min-h-screen flex flex-col items-center">
      
      {/* HEADER */}
      <header className="mb-20 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight uppercase">
          Tools I Use
        </h1>
        <p className="text-sm text-gray-500 mt-3">
          Platforms and tools I use to create, manage, and scale content
        </p>
      </header>

      {/* GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-16 w-full max-w-6xl">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center group cursor-pointer"
          >
            {/* IMAGE CARD */}
            <div className="w-28 h-36 md:w-36 md:h-48 mb-5 overflow-hidden rounded-2xl bg-white/40 backdrop-blur-sm shadow-sm transition-all duration-500 group-hover:shadow-xl">
              
              <img
                src={tool.img}
                alt={tool.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            {/* TITLE */}
            <h3 className="italic text-base md:text-lg transition-all duration-300 group-hover:tracking-wide">
              {tool.title}
            </h3>

            {/* CATEGORY */}
            <span className="uppercase text-[10px] tracking-[0.2em] text-gray-500 opacity-0 group-hover:opacity-100 transition duration-300 mt-1">
              {tool.category}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}