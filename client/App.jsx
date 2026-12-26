import { useEffect, useState } from 'react';
import { biz } from './config.js';

const services = [
  ['🚚', 'Goods Transport', 'Reliable transportation for your goods from pickup to destination.'],
  ['🚛', 'Full Truck Load', 'Dedicated truck booking for your entire consignment.'],
  ['📦', 'Part Load', 'Ship smaller consignments without booking a full truck.'],
  ['🗺️', 'All India Service', 'Talk to us about your transport requirements across India.']
];
const benefits = [
  ['01', 'Clear communication', 'Know what details are needed and what to expect before confirming a booking.'],
  ['02', 'Options for your load', 'Ask about full truck or part-load transport for your consignment.'],
  ['03', 'Route-first planning', 'We review your pickup, destination and goods before discussing a suitable option.'],
  ['04', 'Direct local support', 'Speak with our Surat-based team about your transport requirement.']
];
const steps = [
  ['01', 'Share your details', 'Tell us your pickup location, destination and goods details.'],
  ['02', 'Confirm your rate', 'Discuss your route and freight with our team.'],
  ['03', 'Book your transport', 'Finalise the details and move ahead with your booking.']
];
const faqs = [
  ['What transport services does Swastik Goods Service offer?', 'We help arrange goods transport, including full truck load and part-load options. Share your route and consignment details so our team can discuss what fits your requirement.'],
  ['How do I request a transport quote?', 'Use the quote form on this page, call us, or send your details on WhatsApp. Include your pickup city, destination, goods and approximate weight for a more useful discussion.'],
  ['Do you handle part-load consignments?', 'Part-load transport may suit consignments that do not need a full truck. Availability depends on your route and load, so contact us with the details to check your options.'],
  ['Which locations do you serve?', 'We are based in Surat, Gujarat, and can discuss transport requirements for routes across India. Please confirm your pickup and delivery locations with our team before booking.'],
  ['How is the transport price decided?', 'The quote depends on factors such as route, goods, approximate weight or size, and the transport option required. Our team will discuss the applicable rate with you before you confirm.'],
  ['What information should I share before booking?', 'Please share pickup and delivery locations, goods description, approximate weight or dimensions, preferred dates and a contact number. Our team may ask for more details based on the consignment.'],
  ['Can I transport any type of goods?', 'Please tell us what you plan to transport before booking. We will review the consignment details with you and confirm whether we can assist.'],
  ['Is a quote request a confirmed booking?', 'No. A request helps us understand your requirement. The booking is confirmed only after you discuss and agree on the route, rate and other transport details with our team.']
];

const whatsappUrl = message =>
  `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(message)}`;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  [biz.address, biz.city, biz.region, biz.postalCode].filter(Boolean).join(', ')
)}`;

function Truck() {
  return (
    <svg className="truck" viewBox="0 0 220 110" aria-hidden="true">
      <rect x="4" y="10" width="135" height="70" rx="6" fill="#c8141c" />
      <text x="71" y="53" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="22">SWASTIK</text>
      <path d="M144 30h40l28 28v22h-68z" fill="#f5b800" />
      <path d="M154 37h26l19 20h-45z" fill="#dff3ff" />
      {[38, 76, 180].map(x => (
        <g key={x} className="wheel">
          <circle cx={x} cy="86" r="17" fill="#111" /><circle cx={x} cy="86" r="7" fill="#ccc" />
          <path d={`M${x - 7} 86h14M${x} 79v14`} stroke="#444" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function Crates() {
  // isometric line boxes: [x, y] of each top corner
  const boxes = [[90, 120], [210, 120], [150, 154], [150, 86]];
  return (
    <svg className="crates reveal" viewBox="0 0 300 250" aria-hidden="true">
      {boxes.map(([x, y], n) => (
        <g key={n} className="crate" style={{ animationDelay: `${n * -0.9}s` }}>
          <path d={`M${x} ${y - 34}l58 33-58 33-58-33z`} />
          <path d={`M${x - 58} ${y - 1}v36l58 33v-36zM${x + 58} ${y - 1}v36l-58 33`} />
          <path className="tape" d={`M${x - 29} ${y - 18}l58 33v18`} />
        </g>
      ))}
    </svg>
  );
}

function Marquee() {
  const words = ['Goods Transport', 'Full Truck Load', 'Part Load', 'All India Service'];
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[...words, ...words, ...words, ...words].map((w, n) => <span key={n}>{w}</span>)}</div>
    </div>
  );
}

const rise = (text, start) => text.split(' ').map((w, n) => (
  <span key={n}><span className="word" style={{ animationDelay: `${(start + n) * 0.09}s` }}>{w}</span>{' '}</span>
));

function Quote() {
  const empty = { name: '', phone: '', from: '', to: '', goods: '', website: '' };
  const [f, setF] = useState(empty);
  const [status, setStatus] = useState('');
  const field = (k, label, extra = {}) => (
    <input
      name={k}
      placeholder={label}
      aria-label={label}
      value={f[k]}
      onChange={e => setF({ ...f, [k]: e.target.value })}
      {...extra}
    />
  );
  const wa = whatsappUrl(
    `Hello, I would like a goods transport quote.\nName: ${f.name || '-'}\nMobile: ${f.phone || '-'}\nPickup: ${f.from || '-'}\nDestination: ${f.to || '-'}\nGoods/weight: ${f.goods || '-'}`
  );
  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const r = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f)
      });
      setStatus(r.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="quote-layout">
      <div className="quote-copy">
        <span className="eyebrow">LET'S TALK</span>
        <h2>Get a transport quote</h2>
        <p>Send us your pickup and destination details on WhatsApp. Our team will get in touch.</p>
        <a className="btn btn-whatsapp" href={whatsappUrl('Hello, I would like a goods transport quote.')} target="_blank" rel="noreferrer">
          <span aria-hidden="true">◉</span> Chat with us on WhatsApp
        </a>
        <a className="quote-phone" href={`tel:+91${biz.phones[0]}`}>Or call us: +91 {biz.phones[0]}</a>
      </div>
      <form onSubmit={submit} className="quote-form">
        <h3>Request a quote</h3>
        <p>Fill out the form, or start a chat with us on WhatsApp.</p>
        <div className="form-grid">
          {field('name', 'Your name', { required: true, maxLength: 80, autoComplete: 'name' })}
          {field('phone', 'Mobile number', { required: true, type: 'tel', pattern: '[0-9]{10}', maxLength: 10, autoComplete: 'tel' })}
          {field('from', 'Pickup city', { required: true, maxLength: 80 })}
          {field('to', 'Destination city', { required: true, maxLength: 80 })}
        </div>
        {field('goods', 'Goods and weight (optional)', { maxLength: 300 })}
        <input className="trap" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.website} onChange={e => setF({ ...f, website: e.target.value })} />
        <button className="btn btn-submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Submit request'}
        </button>
        <a className="btn btn-whatsapp form-whatsapp" href={wa} target="_blank" rel="noreferrer">
          Send details on WhatsApp ↗
        </a>
        <p className="form-status" role="status" aria-live="polite">
          {status === 'ok' && 'Thanks! We have received your enquiry and will contact you soon.'}
          {status === 'error' && 'We could not save your enquiry. Please send it directly on WhatsApp.'}
        </p>
      </form>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    const root = document.documentElement;
    const onScroll = () => root.style.setProperty('--p', window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight));
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 3D tilt, sirf mouse wale devices par
    const fine = window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches;
    const cards = fine ? [...document.querySelectorAll('.service-card,.step-card,.quote-form')] : [];
    const move = e => {
      const c = e.currentTarget, r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * (c.tagName === 'FORM' ? 3 : 9)}deg`;
    };
    const leave = e => { e.currentTarget.style.rotate = ''; };
    cards.forEach(c => { c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cards.forEach(c => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); });
    };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <nav className="nav">
        <a className="brand" href="#home" aria-label={`${biz.name} home`}>
          <span className="brand-mark">S</span>
          <span>SWASTIK<small>GOODS SERVICE</small></span>
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">About us</a>
          <a href="#process">How it works</a>
          <a href="#faq">FAQs</a>
          <a href="#location">Location</a>
        </div>
        <a className="nav-cta" href="#quote">Get a quote <span aria-hidden="true">↗</span></a>
        <details className="menu">
          <summary aria-label="Menu"><i /><i /><i /></summary>
          <div onClick={e => e.currentTarget.parentElement.removeAttribute('open')}>
            <a href="#services">Services</a>
            <a href="#about">About us</a>
            <a href="#process">How it works</a>
            <a href="#faq">FAQs</a>
            <a href="#location">Location</a>
            <a href={`tel:+91${biz.phones[0]}`}>Call now</a>
          </div>
        </details>
      </nav>
      <header id="home" className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> RELIABLE GOODS TRANSPORT</span>
          <h1>{rise(biz.name, 1)}<br /><em>{rise('move goods with confidence.', 4)}</em></h1>
          <p>Full truck or part load — tell us what you need and get a quote for your route.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#quote">Get a quote <span aria-hidden="true">↗</span></a>
            <a className="btn btn-outline" href={whatsappUrl('Hello, I would like to know more about your goods transport services.')} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-icon">✓</span>
            <span><strong>Clear, direct communication</strong><small>Ask us about your route and consignment</small></span>
          </div>
        </div>
        <div className="hero-art" aria-label="Swastik Goods Service transport truck">
          <div className="art-glow" />
          <div className="art-label"><span>GOODS</span><span>ON THE MOVE</span></div>
          <div className="scene"><Truck /><div className="road" /></div>
          <span className="art-spark spark-one">✳</span>
          <span className="art-spark spark-two">✳</span>
        </div>
        <div className="hero-bottom"><span>GOODS TRANSPORT</span><span>FULL TRUCK · PART LOAD · ALL INDIA</span></div>
      </header>
      <main>
        <Marquee />
        <section id="services" className="section services-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">TRANSPORT THAT FITS YOUR NEEDS</span><h2>Transport for the way you work.</h2></div>
            <p>Tell us about your goods and route. We’ll help you explore the right transport option.</p>
          </div>
          <div className="service-grid">
            {services.map(([icon, title, text], n) => (
              <article className="service-card reveal" style={{ transitionDelay: `${n * 90}ms` }} key={title}>
                <span className="service-icon" aria-hidden="true">{icon}</span>
                <span className="card-number">0{n + 1}</span>
                <h3>{title}</h3><p>{text}</p>
                <a href="#quote" aria-label={`Ask about ${title}`}>Ask about this service <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="about-inner">
            <div className="about-intro reveal">
              <span className="eyebrow">SWASTIK GOODS SERVICE</span>
              <h2>Your goods.<br /><em>Our commitment.</em></h2>
              <p>Swastik Goods Service is a Surat-based goods transport business helping customers plan the movement of their consignments. We know every load and route is different, so we start by understanding what you need to move and where it needs to go.</p>
              <p>From full truck load to part-load enquiries, our team helps you understand the available option, discuss the freight and confirm the details before you book. Clear, direct communication is at the heart of how we work.</p>
              <p>Whether you are arranging a one-time consignment or exploring transport for your business, tell us about your goods, locations and preferred dates. We will help you take the next step with practical guidance from our Surat team.</p>
              <a className="text-link" href="#quote">Tell us what you need <span aria-hidden="true">→</span></a>
              <Crates />
            </div>
            <div className="benefit-list">
              {benefits.map(([number, title, text]) => (
                <article className="benefit reveal" key={number}>
                  <span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><b aria-hidden="true">↗</b>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="process" className="section process-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">THREE SIMPLE STEPS</span><h2>A simple way to get started.</h2></div>
          </div>
          <div className="steps-grid">
            <div className="route reveal" aria-hidden="true"><i>🚚</i></div>
            {steps.map(([number, title, text]) => (
              <article className="step-card reveal" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="faq" className="faq-section">
          <div className="faq-wrap">
            <div className="faq-heading reveal">
              <span className="eyebrow">ANSWERS BEFORE YOU BOOK</span>
              <h2>Frequently asked questions</h2>
              <p>Have a question about your goods, route or quote? Start here, or get in touch with our team for help with your specific requirement.</p>
            </div>
            <div className="faq-list reveal">
              {faqs.map(([question, answer]) => (
                <details className="faq-item" key={question}>
                  <summary>{question}<span aria-hidden="true">⌄</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
            <a className="faq-cta" href="#quote">Still have questions? Contact us <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section id="location" className="location-section">
          <div className="location-wrap">
            <div className="location-heading reveal">
              <span className="eyebrow">FIND US IN SURAT</span>
              <h2>Visit our office.</h2>
              <p>We’re located near Palasana Chokadi, with Shivam Hospital and SDJ International School nearby.</p>
            </div>
            <div className="location-card reveal">
              <div className="location-details">
                <span className="location-label">OFFICE ADDRESS</span>
                <h3>Swastik Goods Service</h3>
                <address>
                  {biz.address}<br />
                  {biz.city}, {biz.region} {biz.postalCode}
                </address>
                <div className="location-actions">
                  <a className="btn btn-primary" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
                  <a className="location-call" href={`tel:+91${biz.phones[0]}`}>Call +91 {biz.phones[0]}</a>
                </div>
              </div>
              <div className="location-art" aria-hidden="true">
                <span className="location-pin">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" fill="currentColor" />
                    <circle cx="12" cy="10" r="2.5" fill="#f5b800" />
                  </svg>
                </span>
                <span className="location-art-label">OUR OFFICE</span>
                <strong>{biz.city}</strong>
                <span className="location-region">{biz.region}, INDIA</span>
              </div>
            </div>
          </div>
        </section>
        <section id="quote" className="quote-section">
          <Quote />
        </section>
      </main>
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">S</span><span>SWASTIK<small>GOODS SERVICE</small></span>
        </a>
        <div className="footer-contact">
          <span>GET IN TOUCH</span>
          {biz.owner && <p>{biz.owner}</p>}
          {biz.city && <p>Service location: {biz.city}</p>}
          {biz.phones.map(p => <a key={p} href={`tel:+91${p}`}>+91 {p}</a>)}
          {biz.address && <a href="#location">View office address</a>}
          {biz.email && <a href={`mailto:${biz.email}`}>{biz.email}</a>}
        </div>
        <div className="footer-end"><span>Goods transport, made simple.</span><a href="#home">Back to top ↑</a></div>
      </footer>
      <a
        className="float"
        href={whatsappUrl('Hello, I would like to know more about your goods transport services.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Start a chat on WhatsApp"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M20 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.3-3.7A8.2 8.2 0 1 1 20 11.5Z" />
          <path d="M8.5 8.5c.3-.5.6-.5.9-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5v.4c0 .3 0 .6-.5.9-.5.3-1.2.5-2 .3-1-.2-2.2-.8-3.4-2-1.2-1.2-1.8-2.4-2-3.4-.2-.8 0-1.5.6-2Z" />
        </svg>
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
