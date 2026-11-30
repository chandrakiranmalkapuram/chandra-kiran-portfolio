import React from 'react';
import { ArrowRight, FileCheck2, GitCommitHorizontal, Images, Merge, MousePointerClick, Sparkles, UserCheck, Volume2, WifiOff } from 'lucide-react';
import type { ProjectVisual } from '../types';

/**
 * Simple illustrations for the featured project cards.
 * Each one shows a single idea in a few large, readable words.
 * They are decorative: the card text carries the meaning for screen readers.
 */

const CheckCharacter: React.FC = () => (
  <div className="viz viz-check">
    <div className="viz-col">
      <span className="viz-label">Shelf location</span>
      <div className="viz-keys">
        <span>10</span>
        <span>A</span>
        <span>K</span>
      </div>
    </div>
    <ArrowRight className="viz-arrow" size={22} />
    <div className="viz-col">
      <span className="viz-label">Check letter</span>
      <div className="viz-answer">
        <span className="viz-letter">N</span>
        <span className="viz-word">
          <Volume2 size={15} />
          “November”
        </span>
      </div>
    </div>
  </div>
);

const CommitFlow: React.FC = () => {
  const steps = [
    { icon: <GitCommitHorizontal size={20} />, text: 'Code is pushed' },
    { icon: <Sparkles size={20} />, text: 'AI drafts a post' },
    { icon: <UserCheck size={20} />, text: 'You approve & publish' }
  ];
  return (
    <div className="viz viz-flow">
      {steps.map((step, i) => (
        <React.Fragment key={step.text}>
          {i > 0 && <ArrowRight className="viz-arrow" size={18} />}
          <div className="viz-step">
            <span className="viz-step-icon">{step.icon}</span>
            <span>{step.text}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

const Rota: React.FC = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  // e = early, l = late, o = off
  const rows: { name: string; shifts: string }[] = [
    { name: 'Alex', shifts: 'eelol' },
    { name: 'Sam', shifts: 'lloee' },
    { name: 'Priya', shifts: 'oeell' }
  ];
  return (
    <div className="viz viz-rota">
      <div className="rota-grid">
        <span />
        {days.map((d) => (
          <span key={d} className="rota-day">{d}</span>
        ))}
        {rows.map((row) => (
          <React.Fragment key={row.name}>
            <span className="rota-name">{row.name}</span>
            {row.shifts.split('').map((s, i) => (
              <span key={i} className={`rota-cell rota-${s}`} />
            ))}
          </React.Fragment>
        ))}
      </div>
      <div className="rota-legend">
        <span><i className="rota-e" /> Early</span>
        <span><i className="rota-l" /> Late</span>
        <span><i className="rota-o" /> Day off</span>
      </div>
    </div>
  );
};

const RetailAi: React.FC = () => (
  <div className="viz viz-chat">
    <p className="bubble bubble-user">Which toner fits the Brother HL-L2350DW?</p>
    <p className="bubble bubble-bot">
      The <strong>TN-2410</strong>, or the high-yield <strong>TN-2420</strong>. Want me to check stock?
    </p>
  </div>
);

const LocationRecovery: React.FC = () => (
  <div className="viz viz-recovery">
    <div className="viz-col">
      <span className="viz-label">Misheard code</span>
      <span className="recovery-input">08-D-14</span>
    </div>
    <ArrowRight className="viz-arrow" size={20} />
    <ol className="recovery-list">
      <li className="recovery-top">
        <span className="recovery-code">08-T-14</span>
        <span className="recovery-score">Most likely</span>
      </li>
      <li>
        <span className="recovery-code">08-B-14</span>
        <span className="recovery-score">Possible</span>
      </li>
    </ol>
  </div>
);

const Retinopathy: React.FC = () => (
  <div className="viz viz-fusion">
    <div className="fusion-models">
      {['CNN', 'SVM', 'Neural net'].map((m) => (
        <span key={m} className="fusion-model">{m}</span>
      ))}
    </div>
    <Merge className="viz-arrow fusion-merge" size={22} />
    <div className="viz-col">
      <span className="fusion-result">Combined result</span>
      <span className="viz-label">Fuzzy fusion</span>
    </div>
  </div>
);

const Invitation: React.FC = () => (
  <div className="viz viz-invite">
    <div className="invite-card">
      <span className="invite-small">Together with their families</span>
      <span className="invite-big">Save the date</span>
      <span className="invite-scratch" />
    </div>
    <span className="viz-label">Scratch to reveal</span>
  </div>
);

const OrbitApp: React.FC = () => {
  const steps = [
    { icon: <Images size={20} />, text: 'Drop your files' },
    { icon: <MousePointerClick size={20} />, text: 'Pick “Combine to PDF”' },
    { icon: <FileCheck2 size={20} />, text: 'Saved beside the originals' }
  ];
  return (
    <div className="viz viz-orbit">
      <div className="viz-flow">
        {steps.map((step, i) => (
          <React.Fragment key={step.text}>
            {i > 0 && <ArrowRight className="viz-arrow" size={18} />}
            <div className="viz-step">
              <span className="viz-step-icon">{step.icon}</span>
              <span>{step.text}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
      <span className="orbit-offline">
        <WifiOff size={14} /> Offline · nothing leaves your Mac
      </span>
    </div>
  );
};

const visuals: Record<ProjectVisual, React.FC> = {
  'check-character': CheckCharacter,
  commitflow: CommitFlow,
  rota: Rota,
  'retail-ai': RetailAi,
  'location-recovery': LocationRecovery,
  retinopathy: Retinopathy,
  invitation: Invitation,
  orbit: OrbitApp
};

export const ProjectVisualPanel: React.FC<{ visual: ProjectVisual }> = ({ visual }) => {
  const Visual = visuals[visual];
  return (
    <div className="work-visual" aria-hidden="true">
      <Visual />
    </div>
  );
};
