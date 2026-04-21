import { Link, useParams } from "react-router-dom";
// import {  projects } from "../Projects/Project";
import Projects from "../Sections/Projects/Projects";
import ProjectsPage from "../Sections/Projects/ProjectPage";



export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();

  const project = ProjectsPage.find((p) => p.slug === slug);

  // Graceful fallback if slug doesn't match any project
  if (!project) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#e6d8cc]">
        <h1 className="text-3xl font-bold mb-4">Project not found</h1>
        <p className="text-gray-600 mb-8">
          The case study you're looking for doesn't exist.
        </p>
        <Link
          to="/#projects"
          className="px-6 py-3 bg-black text-white rounded-full hover:opacity-80 transition"
        >
          Back to Projects
        </Link>
      </main>
    );
  }

  return <Projects {...project} />;
}


