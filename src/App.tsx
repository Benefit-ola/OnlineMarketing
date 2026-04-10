import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/Layout/MainLayout/MainLayout";
import HomePage from "./components/pages/Home/Home";
import WorkExperience from "./components/pages/WorkExperience/WorkExperience";



function App() {
  return (
    <MainLayout>
      <Routes>

        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Dynamic Case Studies */}
        {/* <Route path="/case-studies/:slug" element={<CaseStudyPage />} /> */}

        {/* Other pages */}
        <Route path="/work-experience" element={<WorkExperience />} />

      </Routes>
    </MainLayout>
  );
}

export default App;