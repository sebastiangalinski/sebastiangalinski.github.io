import { useState } from "react";

export function getToggleLabel(isOpen, label) {
  return `${isOpen ? "Close" : "Open"} ${label} ${isOpen ? "▲" : "▼"}`;
}

export function ProjectView({ project, children }) {
  const [openVideoHref, setOpenVideoHref] = useState(null);
  const videoLinks = project.links.filter((link) => link.video);

  return (
    <article className="project" id={`project-${project.id}`}>
      <div className="project-copy">
        <h3>
          <a className="project-title" href={`#project-${project.id}`}>
            {project.title}
          </a>
        </h3>
        <dl className="project-meta">
          <div><dt>Duration</dt><dd>{project.duration}</dd></div>
          {project.collaborators && (
            <div><dt>Collaborators</dt><dd>{project.collaborators}</dd></div>
          )}
        </dl>
        <p>{project.description}</p>
        {project.keywords?.length > 0 && (
          <section className="project-tag-section" aria-label="Project keywords">
            <h4>Keywords</h4>
            <ul className="project-keywords">
              {project.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
            </ul>
          </section>
        )}
        {project.tools?.length > 0 && (
          <section className="project-tag-section" aria-label="Tools used">
            <h4>Tools</h4>
            <ul className="project-keywords">
              {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </section>
        )}
        <div className="project-links">
          {project.links.filter((link) => !link.video).map((link) => (
            link.disabled ? (
              <button className="button button-secondary" type="button" disabled key={link.label}>
                {link.label}
              </button>
            ) : (
              <a className="button button-secondary" href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>
                {link.label} →
              </a>
            )
          ))}
          {videoLinks.map((link) => {
            const isOpen = openVideoHref === link.href;
            return (
              <button
                className="button button-primary demo-toggle"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`demo-${project.id}`}
                onClick={() => setOpenVideoHref(isOpen ? null : link.href)}
                key={link.href}
              >
                {getToggleLabel(isOpen, link.label)}
              </button>
            );
          })}
          {children}
        </div>
        {videoLinks.map((link) => openVideoHref === link.href && (
          <div className="documentary-frame demo-frame" id={`demo-${project.id}`} key={link.href}>
            <div className="documentary-toolbar">
              <span>Now playing: {link.videoTitle}</span>
            </div>
            <div className="embed-wrapper">
              <video controls preload="metadata">
                <source src={link.href} type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </div>
          </div>
        ))}
      </div>
      <section className="project-preview" aria-label={`${project.title} preview`}>
        <h4>Preview</h4>
        <ProjectMedia media={project.preview} projectTitle={project.title} />
      </section>
    </article>
  );
}

function ProjectMedia({ media, projectTitle }) {
  if (media === "TBA" || !media) {
    return (
      <div className="project-media project-media-tba" aria-label={`${projectTitle} preview picture to be added`}>
        <span>Preview picture TBA</span>
      </div>
    );
  }

  if (media.type === "image") {
    return (
      <figure className="project-media">
        <img src={media.src} alt={media.alt || projectTitle} />
        {media.caption && <figcaption>{media.caption}</figcaption>}
      </figure>
    );
  }

  if (media.type === "video") {
    return (
      <figure className="project-media">
        <video autoPlay muted loop playsInline preload="metadata" aria-label={media.title}>
          <source src={media.src} type="video/mp4" />
          Your browser does not support the video element.
        </video>
      </figure>
    );
  }

  return (
    <div className="project-media project-media-tba" aria-label={`${projectTitle} preview image to be added`}>
      <span>Preview picture TBA</span>
    </div>
  );
}
