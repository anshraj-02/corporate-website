import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, ChevronDown, Code2, Command, Globe2, Layers3, Link, Menu, Moon, MoveRight, Play, Quote, Sparkles, Sun, X } from 'lucide-react';
import './styles.css';

const heroImage = 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const teamImage = 'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const services = [
  { number: '01', icon: Code2, title: 'Product engineering', text: 'From first sketch to a dependable release, we shape software that feels clear, fast, and built to last.', tags: ['Web platforms', 'Mobile experiences', 'SaaS products'] },
  { number: '02', icon: Layers3, title: 'Digital transformation', text: 'We untangle legacy systems and connect the right tools so your organization can move with confidence.', tags: ['Cloud strategy', 'System integration', 'Data foundations'] },
  { number: '03', icon: Globe2, title: 'Experience design', text: 'Human-centered interfaces that make complex products feel surprisingly simple and genuinely useful.', tags: ['UX strategy', 'Design systems', 'Prototyping'] },
];

const projects = [
  { name: 'Northstar Health', category: 'Digital health platform', year: '2025', image: teamImage, color: 'coral' },
  { name: 'Luma Finance', category: 'Fintech infrastructure', year: '2024', image: heroImage, color: 'blue' },
  { name: 'Field Notes', category: 'Knowledge management', year: '2024', image: 'https://images.pexels.com/photos/17485706/pexels-photo-17485706.png?auto=compress&cs=tinysrgb&h=650&w=940', color: 'yellow' },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement"><span className="pulse" /> Kinetrexa is building for the next decade <a href="#contact">Start a conversation <ArrowUpRight size={14} /></a></div>
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><Command size={18} /></span><span>Kinetrexa<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#work" onClick={closeMenu}>Work</a><a href="#careers" onClick={closeMenu}>Careers <span className="nav-count">4</span></a>
        </nav>
        <div className="nav-actions"><button className="theme-toggle" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button><a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16} /></a><button className="menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-copy reveal"><p className="eyebrow"><span>Independent digital studio</span> · Since 2016</p><h1>Building what’s <em>next.</em></h1><p className="hero-text">We partner with ambitious teams to turn complex challenges into simple, powerful digital products.</p><div className="hero-buttons"><a className="button button-primary" href="#work">Explore our work <MoveRight size={17} /></a><a className="text-link" href="#about"><span className="play-icon"><Play size={12} fill="currentColor" /></span> Our approach</a></div></div>
          <div className="hero-art reveal reveal-delay"><div className="hero-image-wrap"><img src={heroImage} alt="Abstract blue digital network" /><div className="image-label"><span className="label-dot" /> System / 01 <span>01 — 04</span></div></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-note"><Sparkles size={15} /><span>Ideas in motion<br /><strong>Every day.</strong></span></div></div>
          <div className="hero-foot"><span>Scroll to explore</span><div className="scroll-line"><i /></div><span>01 / 05</span></div>
        </section>

        <section className="statement section-pad" id="about"><div className="statement-aside"><span className="section-number">01</span><span className="vertical-label">Our point of view</span></div><div className="statement-content"><p className="eyebrow">We believe</p><h2>The best digital products feel <span>inevitable.</span></h2><p>Not because they are simple to make — but because someone took the time to understand the messy, human problem underneath. Kinetrexa brings strategy, design, and engineering together to make that clarity possible.</p><a className="arrow-link" href="#services">More about Kinetrexa <ArrowUpRight size={17} /></a></div><div className="statement-stamp">K<span>×</span>R</div></section>

        <section className="services section-pad" id="services"><div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Useful by design.<br /><span>Powerful by nature.</span></h2></div><p>We help organizations turn their most important ideas into digital experiences people choose to use.</p></div><div className="service-grid">{services.map(({ number, icon: Icon, title, text, tags }) => <article className="service-card" key={number}><div className="service-top"><span>{number}</span><Icon size={23} strokeWidth={1.4} /></div><h3>{title}</h3><p>{text}</p><div className="tag-list">{tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Learn more about ${title}`}><ArrowUpRight size={19} /></a></article>)}</div></section>

        <section className="work section-pad" id="work"><div className="section-heading work-heading"><div><p className="eyebrow">Selected work</p><h2>Small teams.<br /><span>Big shifts.</span></h2></div><a className="arrow-link" href="#contact">View all work <ArrowUpRight size={17} /></a></div><div className="project-grid">{projects.map(project => <article className={`project-card ${project.color}`} key={project.name}><div className="project-image"><img src={project.image} alt="" /><span className="project-year">{project.year}</span></div><div className="project-meta"><div><h3>{project.name}</h3><p>{project.category}</p></div><ArrowUpRight size={20} /></div></article>)}</div></section>

        <section className="quote-band"><div className="quote-mark"><Quote size={34} /></div><blockquote>“Kinetrexa didn't just build the product. They helped us find the product we were trying to build.”</blockquote><div className="quote-author"><span className="author-avatar">MC</span><span><strong>Maya Chen</strong><small>Co-founder, Northstar Health</small></span></div></section>

        <section className="careers section-pad" id="careers"><div className="careers-image"><img src={teamImage} alt="Creative team collaborating around a desk" /><div className="image-caption">Kinetrexa / Studio 01</div></div><div className="careers-copy"><p className="eyebrow">Come as you are</p><h2>Good work needs<br /><span>good people.</span></h2><p>We’re a small, curious team that cares about the details and keeps the ego at the door. If you like making things that matter, there’s a place for you here.</p><a className="button button-dark" href="#contact">See open roles <ArrowUpRight size={17} /></a><div className="openings"><span>Open positions</span><strong>04 <ChevronDown size={16} /></strong></div></div></section>

        <section className="contact section-pad" id="contact"><div className="contact-orb orb-one" /><div className="contact-orb orb-two" /><div className="contact-inner"><p className="eyebrow">Have a good one?</p><h2>Let’s make<br /><em>something useful.</em></h2><p className="contact-intro">Tell us a little about what you’re working on. We’ll get back to you within two working days.</p>{submitted ? <div className="success-message"><span><Check size={17} /></span><div><strong>Message received.</strong><p>Thanks for reaching out. We’ll be in touch soon.</p></div></div> : <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><label><span>Your name</span><input required type="text" placeholder="Jane Smith" /></label><label><span>Work email</span><input required type="email" placeholder="jane@company.com" /></label><label className="full-field"><span>What can we help with?</span><textarea required rows="3" placeholder="A little about your project..." /></label><button className="button button-primary" type="submit">Send inquiry <ArrowUpRight size={17} /></button></form>}</div></section>
      </main>

      <footer className="footer section-pad"><div className="footer-top"><a className="brand" href="#home"><span className="brand-mark"><Command size={18} /></span><span>Kinetrexa<span className="brand-dot">.</span></span></a><p>Independent software studio<br />building what’s next.</p><div className="footer-social"><a href="https://www.linkedin.com" aria-label="LinkedIn"><Link size={17} /></a><a href="#contact" aria-label="Contact"><ArrowUpRight size={17} /></a></div></div><div className="footer-bottom"><span>© 2026 Kinetrexa Software Private Limited</span><span>12B Lachhipur Bankatawa, Gorakhpur, India</span><span>Made with intention.</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
