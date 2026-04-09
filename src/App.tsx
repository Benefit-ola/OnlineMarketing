import MainLayout from "./components/Layout/MainLayout/MainLayout";
import About from "./components/Sections/About/About";
import Contact from "./components/Sections/Contact/Contact";
import Hero from "./components/Sections/Hero/Hero";
import Projects from "./components/Sections/Projects/Projects";
import ServicesPage from "./components/Sections/ServicePage/ServicePage";

function App() {
  return (
    <MainLayout>
      
      <section id="home" className="scroll-mt-28">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-28">
        <About />

      </section>
        <section id="projects" className="scroll-mt-28">
        <Projects/>
      </section>
          <section id="services" className="scroll-mt-28">
        <ServicesPage />
      </section>
           <section id="contact" className="scroll-mt-28">
        <Contact />
      </section>

    </MainLayout>
  );
}

export default App;