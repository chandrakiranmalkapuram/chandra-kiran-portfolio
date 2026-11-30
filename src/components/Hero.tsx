import React from 'react';
import { ArrowUpRight, Cloud, Wrench } from 'lucide-react';
import { BigTitle } from './BigTitle';
import { CountUp } from './motion/CountUp';
import { ScrollText } from './motion/ScrollText';
import { delay } from './motion/delay';
import { personalInfo } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [bright, dim] = personalInfo.heroTitle;

  return (
    <>
      <section id="hero" className="home-section hero" aria-labelledby="hero-title">
        <BigTitle id="hero-title" as="h1" srPrefix={`${personalInfo.name} —`} bright={bright} dim={dim} />
        <p className="hero-intro" data-reveal style={delay(0, 0, 350)}>
          {personalInfo.intro}
        </p>

        <dl className="stats">
          {personalInfo.stats.map((s, i) => (
            <div key={s.label} className="stat" data-reveal style={delay(i, 120, 500)}>
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-value">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="focus-grid">
          {personalInfo.focus.map((f, i) => (
            <a key={f.title} href={f.href} className={`focus-card focus-${f.tone}`} data-reveal style={delay(i, 150, 650)}>
              {f.tone === 'violet' ? <Cloud size={26} aria-hidden="true" /> : <Wrench size={26} aria-hidden="true" />}
              <span className="focus-title">{f.title}</span>
              <span className="focus-text">{f.text}</span>
              <span className="focus-arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="home-section statement" aria-label="About me">
        <p className="statement-label" data-reveal>
          About me
        </p>
        <ScrollText text={personalInfo.statement} className="statement-text" />
      </section>
    </>
  );
};
