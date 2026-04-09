import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/Layout/MainLayout/MainLayout";
import About from "./components/Sections/About/About";
import Contact from "./components/Sections/Contact/Contact";
import Hero from "./components/Sections/Hero/Hero";

import ProjectsPage from "./components/Sections/Projects/ProjectPage";
import ServicesPage from "./components/Sections/ServicePage/ServicePage";
import TikTokPage from "./components/pages/tiktokPage";
import InstagramPage from "./components/pages/Instagram.Page";
import WhatsAppPage from "./components/pages/WhatsAppPage";
import Tools from "./components/Sections/ToolPage/Tools";
import WorkExperience from "./components/pages/WorkExperience/WorkExperience";


function App() {
  return (
    <MainLayout>
      <Routes>
        {/* Home page layout */}
        <Route
          path="/"
          element={
            <>
              <section id="home"><Hero /></section>
              <section id="about"><About /></section>
              <section id="projects"><ProjectsPage /></section>
              <section id="services"><ServicesPage /></section>
              <section id="contact"><Contact /></section>
               <section id="tools"><Tools /></section>
            </>
          }
        />

        {/* Case study pages */}
        <Route path="/tiktok" element={<TikTokPage />} />
        <Route path="/instagram" element={<InstagramPage/>} />
        <Route path="/whatsAppPage" element={< WhatsAppPage/>} />
         <Route path="/work-experience" element={< WorkExperience/>} />
      </Routes>
    </MainLayout>
  );
}

export default App;