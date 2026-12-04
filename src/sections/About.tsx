import { useRef } from 'react';
import { Boxes, Brain, Cloud, Code2, Database, GitBranch, GraduationCap, Layout, ScanEye, Server, Sparkles, Trophy } from 'lucide-react';
import { gsap, reduced, Split, useGSAP } from '../lib/motion';

const skills = [
  [Code2, 'Python · JavaScript · TypeScript'], [Code2, 'Java · C · C++'], [Layout, 'HTML5 · CSS3 · React.js'], [Boxes, 'Three.js · Spline · Webflow'],
  [Server, 'Node.js · Flask'], [Database, 'MongoDB · Supabase · MySQL'], [Brain, 'TensorFlow · Keras · PyTorch'], [ScanEye, 'OpenCV · YOLOv8'],
  [Sparkles, 'LLMs · CNN · LSTM'], [GitBranch, 'Git · GitHub · Bitbucket · Jira'], [Cloud, 'Netlify · Vercel · Render · Hostinger'],
] as const;

const events = [
  { kind: 'M.Sc.', icon: GraduationCap, when: 'Expected 2027', text: 'M.Sc. Information Technology & Cognitive Systems — Sri Krishna Arts & Science College (SKASC), Coimbatore.', bg: '#DDF1FA', pill: 'CGPA 7.9 / 10' },
  { kind: 'Hackathon', icon: Trophy, when: 'Feb 2026', text: 'XACTITUDE, national intercollegiate IT fest at Kristu Jayanti University, Bengaluru — represented SKASC.', bg: '#EBD9FB' },
  { kind: 'Smart India Hackathon', icon: Trophy, when: 'SIH', text: 'Built a solution for a transport and logistics problem statement.', bg: '#FCEFB4' },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduced()) return;
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const o = { v: 0 }, end = Number(el.dataset.count);
      gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });
    gsap.from('.event', { y: 90, rotate: (i) => [-4, 3, -2][i], opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.events', start: 'top 80%' } });
    gsap.fromTo('.edu', { rotate: 0, y: 60 }, { rotate: -6, y: 0, ease: 'none', scrollTrigger: { trigger: '.events', start: 'top 80%', end: 'bottom 40%', scrub: true } });
    gsap.from('.stat', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 88%' } });
    gsap.from('.skills span', { scale: 0, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: '.skills', start: 'top 88%' } });
  }, { scope: root });

  return (
    <section className="about" id="about" ref={root}>
      <div className="about-grid">
        <div className="about-copy">
          <span className="eyebrow">03 / A little about me</span>
          <Split as="h2" data-split text={'Quick to learn.\n*Eager* to build.'} />
          <p data-reveal>I’m Sreeram, an M.Sc. Information Technology &amp; Cognitive Systems student in Coimbatore. My work spans deep learning, computer vision, machine learning and full-stack web development.</p>
          <p data-reveal>I enjoy building innovative solutions with machine learning and shipping them as real products. I’m adaptable, a fast learner, and eager to contribute to real-world software and AI-driven projects. I speak English, Tamil, Malayalam, Hindi and Telugu.</p>
          <div className="stats">
            <div className="stat"><b><span data-count="4">4</span>+</b><small>Projects built</small></div>
            <div className="stat green"><b><span data-count="2">2</span></b><small>Hackathons</small><em className="party">🎉</em></div>
            <div className="stat dashed"><b><span data-count="5">5</span></b><small>Languages spoken</small></div>
          </div>
          <div className="toolkit" data-reveal>
            <small className="mono">Technical skills</small>
            <div className="skills">{skills.map(([Icon, s]) => <span key={s}><Icon size={14} />{s}</span>)}</div>
          </div>
        </div>
        <div className="events">
          <h3 className="events-title">Education &amp; hackathons <span>🧭</span></h3>
          {events.map((e) => (
            <article className="event" key={e.kind} style={{ background: e.bg }}>
              <header><span><e.icon size={15} /> {e.kind}</span><small>{e.when}</small></header>
              <p>{e.text}</p>
              {e.pill && <span className="event-pill">{e.pill}</span>}
            </article>
          ))}
          <article className="event edu"><header><span><GraduationCap size={15} /> B.Sc.</span><small>2025</small></header><p>B.Sc. Computer Technology — Sri Krishna Adithya College of Arts &amp; Science, Coimbatore. CGPA 7.5 / 10.</p></article>
        </div>
      </div>
    </section>
  );
}
