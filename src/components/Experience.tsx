import React from 'react';
import { BigTitle } from './BigTitle';
import { delay } from './motion/delay';
import { experience, education } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="home-section" aria-labelledby="experience-title">
      <BigTitle id="experience-title" bright="Work &" dim="Education" />

      <ul className="row-list">
        {experience.map((item) => (
          <li key={item.id} className="timeline-row" data-reveal>
            <h3 className="row-title">{item.company}</h3>
            <p className="timeline-role">{item.role} · {item.location}</p>
            <p className="timeline-text">{item.summary}</p>
            <ul className="timeline-points">
              {item.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="timeline-date">{item.period}</p>
          </li>
        ))}

        {education.map((e, i) => (
          <li key={e.id} className="timeline-row" data-reveal style={delay(i, 120)}>
            <h3 className="row-title">{e.institution}</h3>
            <p className="timeline-role">{e.degree} · {e.location}</p>
            {e.note && <p className="timeline-text">{e.note}</p>}
            <p className="timeline-date">{e.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
