import { Link } from "react-router-dom";

const projects = [
  { title: "TikTok Growth", slug: "tiktok" },
  { title: "Instagram Strategy", slug: "instagram" },
  { title: "Facebook Community", slug: "facebook" },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen px-6 md:px-12 py-20 bg-[#e6d8cc]">
      <h1 className="text-4xl font-bold mb-10">Projects</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link key={project.slug} to={`/case-studies/${project.slug}`}>
            <div className="p-6 border border-black/20 rounded-xl hover:scale-105 transition cursor-pointer">
              <h2 className="text-xl font-semibold">{project.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}