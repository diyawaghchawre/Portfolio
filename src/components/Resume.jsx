function Resume() {
  return (
    <section id="resume">
      <div className="resume-box">
        <p className="section-subtitle">MY RESUME</p>

        <h2>Ready to Build Something Great</h2>

        <p className="resume-text">
          Take a look at my resume to learn more about my education,
          technical skills, projects and career journey.
        </p>

        <div className="resume-highlights">
          <div>
            <h3>BCA Graduate</h3>
            <p>Computer Applications</p>
          </div>

          <div>
            <h3>Java Full Stack</h3>
            <p>Currently Learning</p>
          </div>

          <div>
            <h3>Projects</h3>
            <p>Java & Web Development</p>
          </div>
        </div>

        <div className="resume-buttons">
          <a href="/resume.pdf" target="_blank">
            View Resume
          </a>

          <a href="/resume.pdf" download>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;