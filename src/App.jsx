import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Education } from "@/sections/Education";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";
import { ResumeModal } from "./components/ResumeModal";
import { useState } from "react";

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar onResumeClick={() => setIsResumeOpen(true)} />
      <main>
        <Hero onResumeClick={() => setIsResumeOpen(true)} />
        <About />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default App;
