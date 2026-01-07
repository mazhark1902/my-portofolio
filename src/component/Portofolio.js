import React, { Component } from 'react';
import Zmage from 'react-zmage';
import Fade from 'react-awesome-reveal';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = { hoverIndex: null };
  }

  render() {
    if (!this.props.data) return null;

    const projects = this.props.data.projects.map((project, index) => {
      const projectImage = project.image ? 'images/portfolio/' + project.image : 'images/placeholder.png';
      const isHover = this.state.hoverIndex === index;

      return (
        <article
          key={index}
          className="pz-card"
          onMouseEnter={() => this.setState({ hoverIndex: index })}
          onMouseLeave={() => this.setState({ hoverIndex: null })}
          onFocus={() => this.setState({ hoverIndex: index })}
          onBlur={() => this.setState({ hoverIndex: null })}
          aria-label={project.title}
        >
          <a href={project.url || '#'} target={project.url ? '_blank' : '_self'} rel="noopener noreferrer" className="pz-link" aria-label={project.title}>
            <div className="pz-media" role="img" aria-label={project.title}>
              <Zmage alt={project.title} src={projectImage} className={`pz-img ${isHover ? 'pz-img-zoom' : ''}`} />
              <div className={`pz-overlay ${isHover ? 'visible' : ''}`}>
                <span className="pz-icon">↗</span>
              </div>
            </div>

            <div className="pz-body">
              <h3 className="pz-title">{project.title}</h3>
              {project.category && <div className="pz-sub">{project.category}</div>}
              {/* optional small badge */}
              {project.badge && <div className="pz-badge">{project.badge}</div>}
            </div>
          </a>
        </article>
      );
    });

    return (
      <section id="portfolio" aria-labelledby="portfolio-title">
        <style>{`
          .pz-wrap { max-width: 1100px; margin: 0 auto; padding: 20px 12px; }
          #portfolio h1 { margin-bottom: 16px; font-size: 1.5rem; }

          /* responsive compact grid */
          .pz-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 14px;
          }

          .pz-card {
            background: #fff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 6px 18px rgba(15,23,42,0.06);
            transition: transform .20s ease, box-shadow .20s ease;
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 220px;
          }
          .pz-card:hover, .pz-card:focus-within { transform: translateY(-6px); box-shadow: 0 18px 36px rgba(15,23,42,0.10); }

          .pz-link { color: inherit; text-decoration: none; display: flex; flex-direction: column; height: 100%; }

          /* image on top, slightly shorter for compact layout */
          .pz-media { width: 100%; height: 0; padding-bottom: 54%; position: relative; background: #f6f8fb; }
          .pz-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .38s cubic-bezier(.2,.9,.3,1); }
          .pz-img-zoom { transform: scale(1.04); }

          /* subtle overlay on hover */
          .pz-overlay { position: absolute; inset: 0; display:flex; align-items:flex-start; justify-content:flex-end; padding:8px; pointer-events:none; opacity:0; transition: opacity .18s ease; }
          .pz-overlay.visible { opacity:1; }
          .pz-icon { background: rgba(0,0,0,0.45); color: #fff; padding:6px 8px; border-radius:6px; font-size:0.85rem; }

          .pz-body { padding: 12px 12px 16px; text-align: left; display:flex; flex-direction:column; gap:6px; margin-top:auto; }
          .pz-title { margin: 0; font-size: 1.06rem; font-weight:700; color:#0f172a; line-height:1.18; }
          .pz-sub { font-size:0.82rem; color:#6b7280; }
          .pz-badge { margin-top:6px; display:inline-block; background:#eef2ff; color:#3730a3; font-size:0.75rem; padding:4px 8px; border-radius:999px; align-self:flex-start; }

          /* accessibility/focus */
          .pz-link:focus { outline: 3px solid rgba(59,130,246,0.18); outline-offset:4px; border-radius:8px; }

          /* adjustments for very small screens */
          @media (max-width: 420px) {
            .pz-title { font-size: 1.02rem; }
            .pz-media { padding-bottom: 58%; }
            .pz-wrap { padding: 16px 10px; }
          }
        `}</style>

        <Fade left duration={800} distance="20px">
          <div className="pz-wrap">
            <h1 id="portfolio-title">Selected Projects</h1>
            <div className="pz-grid" role="list">
              {projects}
            </div>
          </div>
        </Fade>
      </section>
    );
  }
}

export default Portfolio;
