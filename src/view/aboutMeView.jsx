export function AboutMeView() {
  return (
    <section aria-labelledby="about-heading">
      <h2 id="about-heading">About me</h2>
      <p>I'm interested in the intersection of technology, design and human interaction, with a particular focus on computer graphics, visualisation and interactive experiences.

Through academic projects and student engagement, I've developed experience in programming, 3D modelling, UX and collaborative problem-solving. I'm curious by nature and enjoy exploring how technology can be used to create meaningful, intuitive and engaging experiences.</p>
      <aside className="timeline education-timeline" aria-label="Education timeline">
        <p className="timeline-label">Education</p>
        <ol>
          <li className="timeline-entry">
            <div className="education-timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <span className="timeline-text">
                <span className="education-period">2026-2028</span>
                <span>Master of Science in Interactive Media Technology</span>
              </span>
            </div>
          </li>
          <li className="timeline-entry">
            <div className="education-timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <span className="timeline-text">
                <span className="education-period">2023-2028</span>
                <span>Master of Computer Science in Engineering, Media Technology</span>
              </span>
            </div>
          </li>
          <li className="timeline-entry">
            <div className="education-timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <span className="timeline-text">
                <span className="education-period">2022-2023</span>
                <span>Technical Preparatory Year</span>
              </span>
            </div>
          </li>
        </ol>
      </aside>
      <a className="button button-secondary" href="https://www.linkedin.com/in/sebastian-galinski" target="_blank" rel="noopener noreferrer">
        My LinkedIn profile →
      </a>
      {" "}
      <a className="button button-secondary" href="/CV.pdf" target="_blank" rel="noopener noreferrer">
        My CV →
      </a>
    </section>
  );
}
