import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import "./App.css";

const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-text">
          <p className="hello">Hello, I'm</p>

          <h1>Diya Waghchawre</h1>

          <h2>Java Full Stack Developer</h2>

          <p>
            BCA Graduate passionate about building modern and responsive
            web applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects">View Projects</a>

            <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank">
              View Resume
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={`${import.meta.env.BASE_URL}profile.jpeg`}
            alt="Diya"
            loading="lazy"
          />
        </div>
      </section>

      <Suspense fallback={<p>Loading...</p>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>
    </>
  );
}

export default App;
