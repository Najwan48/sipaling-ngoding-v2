import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutAndResume from "./components/AboutAndResume";
import ProjectsAndFooter from "./components/ProjectsAndFooter";

function App() {
  useEffect(() => {
    // Inisialisasi Smooth Scroll tingkat lanjut
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Fungsi pelambatan linear halus
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-portfolio-cream text-portfolio-dark font-sans selection:bg-portfolio-orange selection:text-portfolio-dark overflow-x-hidden">
      <div className="bg-portfolio-green">
        <Navbar />
        {/* Running Marquee di antara Navbar dan Hero */}
        <div className="w-full bg-portfolio-orange text-portfolio-dark border-y-4 border-portfolio-dark py-3 overflow-hidden font-bold select-none">
          <div className="animate-marquee whitespace-nowrap text-sm tracking-wider uppercase">
            <span>✦ NAJWAN BUSAMAN ✦ WEB DEVELOPER ✦ IT STUDENT ✦ DESIGN ENTHUSIAST ✦ PROBLEM SOLVER ✦ NAJWAN BUSAMAN ✦ WEB DEVELOPER ✦ IT STUDENT ✦ DESIGN ENTHUSIAST ✦ PROBLEM SOLVER ✦ </span>
            <span>✦ NAJWAN BUSAMAN ✦ WEB DEVELOPER ✦ IT STUDENT ✦ DESIGN ENTHUSIAST ✦ PROBLEM SOLVER ✦ NAJWAN BUSAMAN ✦ WEB DEVELOPER ✦ IT STUDENT ✦ DESIGN ENTHUSIAST ✦ PROBLEM SOLVER ✦ </span>
          </div>
        </div>
        <Hero />
      </div>
      <AboutAndResume />
      <ProjectsAndFooter />
    </div>
  );
}

export default App;