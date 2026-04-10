// pages/HomePage.tsx

import About from "../../Sections/About/About";
import Contact from "../../Sections/Contact/Contact";
import Hero from "../../Sections/Hero/Hero";
// import ProjectsPage from "../../Sections/Projects/ProjectPage";
import ServicesPage from "../../Sections/ServicePage/ServicePage";
import Tools from "../../Sections/ToolPage/Tools";
import WorkExperience from "../WorkExperience/WorkExperience";


export default function HomePage() {
  return (
    <>
      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      {/* <section id="projects"><ProjectsPage /></section> */}

      <section id="services"><ServicesPage /></section>
      <section id="work"><WorkExperience /></section>
      <section id="tools"><Tools /></section>
      <section id="contact"><Contact /></section>
    </>
  );
}