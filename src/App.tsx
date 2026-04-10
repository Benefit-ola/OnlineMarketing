import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/Layout/MainLayout/MainLayout";
import HomePage from "./components/pages/Home/Home";
import WorkExperience from "./components/pages/WorkExperience/WorkExperience";
import CaseStudyPage from "./components/CaseStudyPage/CaseStudyPage";
import TestimonialsPage from "./components/pages/TestimonialPage/TestimonialPage";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
        <Route path="/work-experience" element={<WorkExperience />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
      </Routes>
    </MainLayout>
  );
}

export default App;