import "./App.css";
import Experience from "./components/sections/Experience";
import Footer from "./components/sections/Footer";
import Hero from "./components/sections/Hero";
import LeftSidebar from "./components/sections/LeftSidebar";
import Navbar from "./components/sections/Navbar";
import Projects from "./components/sections/Projects";
import RightSidebar from "./components/sections/RightSidebar";
import Skills from "./components/sections/Skills";

function App() {
  return (
    <>
      <Navbar />
      <LeftSidebar />
      <RightSidebar />

      {/* Main content */}
      <main className="relative z-10 w-full">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
      </main>
      <Footer />
    </>
  );
}

export default App;