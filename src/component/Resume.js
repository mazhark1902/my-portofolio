import { Component } from 'react';
import Slide from 'react-awesome-reveal';

class Resume extends Component {
  getRandomColor() {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  render() {
    if (!this.props.data) return null;

    const skillmessage = this.props.data.skillmessage;

    // working experience (new)
    // working experience (new)
    const workExperience = this.props.data.workExperience
      ? this.props.data.workExperience.map((job, i) => {
          return (
            <div
              key={job.company + i}
              style={{
                marginBottom: '22px',
                padding: '14px',
                borderRadius: '10px',
                textAlign: 'center',
                background: '#ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <img
                src={job.logo}
                alt={job.company}
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'cover',
                  margin: '0 auto 10px',
                  borderRadius: '8px',
                }}
              />

              <h3 style={{ margin: '6px 0 8px' }}>{job.company}</h3>

              <p className="info" style={{ margin: '0 0 10px', color: '#444' }}>
                {job.title} <span style={{ padding: '0 6px' }}>&bull;</span>
                <em className="date" style={{ color: '#666' }}>
                  {job.years}
                </em>
              </p>

              {Array.isArray(job.description) ? (
                <ul
                  style={{
                    display: 'inline-block',
                    textAlign: 'left', // keep list text left for readability
                    marginTop: '8px',
                    paddingLeft: '18px',
                    maxWidth: '680px',
                    lineHeight: '1.5',
                  }}
                >
                  {job.description.map(function (point, idx) {
                    return (
                      <li key={idx} style={{ marginBottom: '8px' }}>
                        {point}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p style={{ marginTop: '8px' }}>{job.description}</p>
              )}
            </div>
          );
        })
      : null;

    const education = this.props.data.education.map(function (education) {
      return (
        <div key={education.school}>
          <img src={education.logo} alt={education.school} style={{ width: '65px', height: '65px' }} />
          <h3>{education.school}</h3>

          <p className="info">
            {education.degree} <span>&bull;</span>
            <em className="date">{education.graduated}</em>
          </p>
          <p>{education.description}</p>
        </div>
      );
    });

    const work = this.props.data.work.map(function (work) {
      return (
        <div key={work.company}>
          <h3>{work.company}</h3>
          <p className="info">
            {work.title}
            <span>&bull;</span> <em className="date">{work.years}</em>
          </p>
          <p>{work.description}</p>
        </div>
      );
    });

    const skills = this.props.data.skills.map((skills) => {
      const backgroundColor = this.getRandomColor();
      const className = 'bar-expand ' + skills.name.toLowerCase();
      const width = skills.level;

      return (
        <li key={skills.name}>
          <span style={{ width, backgroundColor }} className={className}></span>
          <em>{skills.name}</em>
        </li>
      );
    });

    return (
      <section id="resume">
        <Slide left duration={1300}>
          <div className="row education">
            <div className="three columns header-col">
              <h1>
                <span>Education</span>
              </h1>
            </div>

            <div className="nine columns main-col">
              <div className="row item">
                <div className="twelve columns">{education}</div>
              </div>
            </div>
          </div>
        </Slide>

        {workExperience && (
          <Slide left duration={1300}>
            <div className="row work">
              <div className="three columns header-col">
                <h1>
                  <span>Working</span>
                  <br />
                  <br />
                  <span>Experience</span>
                </h1>
              </div>

              <div className="nine columns main-col">
                <div className="row item">
                  <div className="twelve columns">{workExperience}</div>
                </div>
              </div>
            </div>
          </Slide>
        )}

        <Slide left duration={1300}>
          <div className="row work">
            <div className="three columns header-col">
              <h1>
                <span>Organizational</span>
                <br />
                <br />

                <span>Experience</span>
              </h1>
            </div>

            <div className="nine columns main-col">
              <div className="row item">
                <div className="twelve columns">{work}</div>
              </div>
            </div>
          </div>
        </Slide>

        <Slide left duration={1300}>
          <div className="row skill">
            <div className="three columns header-col">
              <h1>
                <span>Skills</span>
              </h1>
            </div>

            <div className="nine columns main-col">
              <p>{skillmessage}</p>
              <div className="bars">
                <ul className="skills">{skills}</ul>
              </div>
            </div>
          </div>
        </Slide>
      </section>
    );
  }
}

export default Resume;
