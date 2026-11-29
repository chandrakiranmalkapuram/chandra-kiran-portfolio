import React from 'react';
import { Atom, Bot, Braces, Cloud, Code, Container, Database, Server, Workflow } from 'lucide-react';
import { BigTitle } from './BigTitle';
import { delay } from './motion/delay';
import { tools } from '../data/portfolioData';
import type { ToolIcon } from '../types';

const icons: Record<ToolIcon, React.FC<{ size?: number }>> = {
  cloud: Cloud,
  container: Container,
  workflow: Workflow,
  code: Code,
  braces: Braces,
  atom: Atom,
  server: Server,
  database: Database,
  bot: Bot
};

export const Tools: React.FC = () => {
  return (
    <section id="tools" className="home-section" aria-labelledby="tools-title">
      <BigTitle id="tools-title" bright="Tools" dim="I use" />

      <ul className="tools-grid">
        {tools.map((tool, i) => {
          const Icon = icons[tool.icon];
          return (
            <li key={tool.name} className="tool" data-reveal style={delay(i, 70)}>
              <span className="tool-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span>
                <span className="tool-name">{tool.name}</span>
                <span className="tool-use">{tool.use}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
