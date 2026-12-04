import { useRef } from 'react';
import { Brain, Check, Code2, Rocket, Search, Workflow, type LucideIcon } from 'lucide-react';
import { gsap, reduced, Split, useGSAP } from '../lib/motion';

const steps: [string, string, string, LucideIcon, string][] = [
  ['01', 'Understand the problem', 'Read the brief, study the data and look at existing approaches before writing any code.', Search, '#DDF1FA'],
  ['02', 'Plan the system', 'Sketch the pipeline or architecture — data flow, models, APIs and storage — so the pieces fit together.', Workflow, '#EBD9FB'],
  ['03', 'Build the model', 'Prepare data and train models with TensorFlow, Keras or PyTorch, then measure and iterate.', Brain, '#FCEFB4'],
  ['04', 'Ship the product', 'Wrap it in a usable interface with React.js, Node.js or Flask and a database like MongoDB or MySQL.', Code2, '#D5F5DC'],
  ['05', 'Deploy and learn', 'Put it live on Netlify, Vercel, Render or Hostinger, gather feedback and keep improving.', Rocket, '#FBE3D6'],
];

/** Connected learning-plan style timeline; the line fills as you scroll. */
export default function Approach() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo('.tl-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 60%', end: 'bottom 60%', scrub: true } });
    gsap.utils.toArray<HTMLElement>('.tl-item').forEach((it, i) => {
      gsap.from(it.querySelector('.tl-card'), { x: i % 2 ? 80 : -80, rotate: i % 2 ? 4 : -4, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 80%' } });
      gsap.from(it.querySelector('.tl-node'), { scale: 0, duration: 0.6, ease: 'back.out(3)', scrollTrigger: { trigger: it, start: 'top 62%' } });
      gsap.from(it.querySelector('.tl-ic'), { rotate: -180, scale: 0, duration: 1, ease: 'back.out(1.6)', scrollTrigger: { trigger: it, start: 'top 75%' } });
    });
  }, { scope: root });

  return (
    <section className="approach" id="approach" ref={root}>
      <span className="eyebrow">02 / How I work</span>
      <div className="sec-head">
        <Split as="h2" data-split text={'From idea\nto *deployment.*'} />
        <p data-reveal>How I take a project from the first question to something running in the real world.</p>
      </div>
      <div className="tl">
        <span className="tl-line"><i className="tl-fill" /></span>
        {steps.map(([n, t, d, Icon, bg], i) => (
          <div className={`tl-item ${i % 2 ? 'right' : 'left'}`} key={n}>
            <span className="tl-node" />
            <article className="tl-card" style={{ background: bg }}>
              <i className="tl-ic"><Icon size={20} /></i>
              <span className="mono">Step {n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <div className="tl-actions"><span className="chip ok">Plan · Build · Ship</span><span className="round">⋯</span><span className="round dark"><Check size={14} /></span></div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
