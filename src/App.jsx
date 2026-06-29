/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, orderBy, query, where } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCBLTuZN5OB-uSPAkkU-788aSnNS65ko9g",
  authDomain: "rehmeen-cv.firebaseapp.com",
  projectId: "rehmeen-cv",
  storageBucket: "rehmeen-cv.firebasestorage.app",
  messagingSenderId: "419381290653",
  appId: "1:419381290653:web:509ecdba3485ba4ab75674"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const SERVICE_ID = 'service_gjkbgdf';
const TEMPLATE_ID = 'template_azubmev';
const COMMENT_TEMPLATE_ID = 'template_pttprga';
const PUBLIC_KEY = 'WDEW137erHd16Ld2Z';

const cvData = {
  name: "Rehmeen Mubarak",
  tagline: "Software Engineering Student & Creative Technologist",
  contact: {
    location: "Faisal Town, Lahore, Pakistan",
    email: "rehmeenmubarak@gmail.com",
    phone: "(+92) 329 429 2300",
    linkedin: "https://linkedin.com/in/rehmeen-mubarak",
  },
  education: [
    { degree: "BS Software Engineering", institution: "COMSATS University Islamabad, Lahore Campus", period: "Nov 2023 — Present" },
    { degree: "FSC Pre-Medical", institution: "Kinnaird College for Women University, Lahore", period: "Sep 2021 — May 2023" },
  ],
  experience: [
    {
      role: "Marketing Intern", company: "Bookme", period: "Jul 2025 — Aug 2025",
      bullets: [
        "Designed creative visuals for social media, marketing materials, and branding projects.",
        "Developed innovative design concepts while maintaining brand consistency.",
        "Produced high-quality designs under tight deadlines in collaboration with the marketing team.",
      ],
    },
    {
      role: "Campus Ambassador", company: "AIESEC", period: "Aug 2025 — Present",
      bullets: ["Represented AIESEC on campus, promoting its initiatives and engaging students through outreach activities."],
    },
  ],
  projects: [
    { title: "Epidemic Spread Simulation System", description: "Developed a real-time epidemic spread simulation to predict disease outbreaks with visualizations through data-driven analysis." },
    { title: "Perfume E-Commerce Application", description: "Built an online perfume shopping platform using Firebase for real-time data management, enhancing efficiency and customer experience." },
    { title: "Cyberbullying Detection System", description: "Analysed social media text using a Kaggle dataset to automatically identify and flag harmful content, helping create a safer online environment." },
  ],
  skills: ["Python", "React Fundamentals", "MongoDB Basics", "GitHub", "Programming", "Microsoft Office", "Microsoft 365", "AI Adaptability", "Project Management"],
  languages: [{ name: "Urdu", level: "Native" }, { name: "English", level: "Proficient" }],
};

function Section({ title, children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '0 24px', marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #e8e8e8' }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#2a5c8f', paddingTop: 2 }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{children}</div>
    </div>
  );
}

function Entry({ title, subtitle, period, bullets, description }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: '#111' }}>{title}</div>
        {period && <div style={{ fontSize: 11.5, color: '#aaa', whiteSpace: 'nowrap', flexShrink: 0 }}>{period}</div>}
      </div>
      {subtitle && <div style={{ fontSize: 12.5, color: '#666' }}>{subtitle}</div>}
      {bullets && (
        <ul style={{ marginTop: 4, paddingLeft: 14, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {bullets.map((b, i) => <li key={i} style={{ fontSize: 12.5, color: '#444', lineHeight: 1.55, textAlign: 'left' }}>{b}</li>)}
        </ul>
      )}
      {description && <p style={{ fontSize: 12.5, color: '#444', marginTop: 3, lineHeight: 1.6, textAlign: 'left' }}>{description}</p>}
    </div>
  );
}

function SubscribeSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email || !email.includes('@')) { setStatus('error'); return; }
    setLoading(true);
    try {
      const q = query(collection(db, 'subscribers'), where('email', '==', email));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        setStatus('already');
        setLoading(false);
        return;
      }
      await addDoc(collection(db, 'subscribers'), { email, subscribedAt: new Date().toISOString() });
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, { subscriber_email: email }, PUBLIC_KEY);
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('failed');
    }
    setLoading(false);
  };

  return (
    <div style={{ marginTop: 32, background: '#f0f4f8', borderRadius: 6, padding: '28px 32px', textAlign: 'center' }}>
      <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111', marginBottom: 6 }}>Stay Updated</h2>
      <p style={{ fontSize: 12.5, color: '#666', marginBottom: 18 }}>Subscribe to get notified when Rehmeen updates her CV.</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ padding: '9px 14px', border: '1.5px solid #dde5ee', borderRadius: 4, fontSize: 13, width: 250, outline: 'none' }}
        />
        <button onClick={handleSubscribe} disabled={loading}
          style={{ background: '#2a5c8f', color: '#fff', border: 'none', padding: '9px 22px', borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
          {loading ? 'Checking...' : 'Subscribe'}
        </button>
      </div>
      {status === 'success' && <p style={{ marginTop: 12, color: '#2e7d32', fontSize: 12.5 }}>✅ Subscribed! You'll be notified when the CV is updated.</p>}
      {status === 'already' && <p style={{ marginTop: 12, color: '#e65100', fontSize: 12.5 }}>⚠️ You are already subscribed!</p>}
      {status === 'error' && <p style={{ marginTop: 12, color: '#c62828', fontSize: 12.5 }}>⚠️ Please enter a valid email address.</p>}
      {status === 'failed' && <p style={{ marginTop: 12, color: '#c62828', fontSize: 12.5 }}>❌ Something went wrong. Please try again.</p>}
    </div>
  );
}

function CommentSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch { /* empty */ }
    };
    fetchComments();
  }, [status]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setStatus('error'); return; }
    if (!form.email.includes('@')) { setStatus('invalidemail'); return; }
    setLoading(true);
    try {
      await addDoc(collection(db, 'comments'), { ...form, createdAt: new Date().toISOString() });
      await emailjs.send(SERVICE_ID, COMMENT_TEMPLATE_ID, {
        from_name: form.name, from_email: form.email, message: form.message,
      }, PUBLIC_KEY);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('failed');
    }
    setLoading(false);
  };

  const inputStyle = {
    padding: '9px 14px', border: '1.5px solid #dde5ee', borderRadius: 4,
    fontSize: 13, width: '100%', outline: 'none', fontFamily: "'Segoe UI', sans-serif"
  };

  return (
    <div style={{ marginTop: 20, border: '1.5px solid #e8e8e8', borderRadius: 6, padding: '28px 32px' }}>
      <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111', marginBottom: 6 }}>Leave a Suggestion</h2>
      <p style={{ fontSize: 12.5, color: '#666', marginBottom: 20 }}>Have feedback or suggestions? Rehmeen would love to hear it!</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} style={inputStyle} />
          <input name="email" placeholder="Your email" value={form.email} onChange={handleChange} style={inputStyle} />
        </div>
        <textarea name="message" placeholder="Write your suggestion here..." value={form.message} onChange={handleChange} rows={4}
          style={{ ...inputStyle, resize: 'vertical' }} />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={handleSubmit} disabled={loading}
            style={{ background: '#2a5c8f', color: '#fff', border: 'none', padding: '9px 24px', borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            {loading ? 'Sending...' : 'Send Suggestion'}
          </button>
        </div>
      </div>
      {status === 'success' && <p style={{ marginTop: 12, color: '#2e7d32', fontSize: 12.5 }}>✅ Thanks! Your suggestion has been sent.</p>}
      {status === 'error' && <p style={{ marginTop: 12, color: '#c62828', fontSize: 12.5 }}>⚠️ Please fill in all fields.</p>}
      {status === 'invalidemail' && <p style={{ marginTop: 12, color: '#c62828', fontSize: 12.5 }}>⚠️ Please enter a valid email address.</p>}
      {status === 'failed' && <p style={{ marginTop: 12, color: '#c62828', fontSize: 12.5 }}>❌ Something went wrong. Please try again.</p>}

      {comments.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 14, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Suggestions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {comments.map(c => (
              <div key={c.id} style={{ background: '#f7f7f5', borderRadius: 4, padding: '12px 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>{c.name}</span>
                  <span style={{ fontSize: 11, color: '#aaa' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
                </div>
                <p style={{ fontSize: 12.5, color: '#444', lineHeight: 1.55 }}>{c.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7f7f5', padding: '40px 20px', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ maxWidth: 760, margin: '0 auto', background: '#fff', padding: '48px 52px', boxShadow: '0 2px 24px rgba(0,0,0,0.07)' }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div>
              <h1 style={{ fontSize: 34, fontWeight: 400, color: '#111', letterSpacing: '-0.02em', marginBottom: 4 }}>{cvData.name}</h1>
              <p style={{ fontSize: 13, color: '#666' }}>{cvData.tagline}</p>
            </div>
            <button onClick={() => window.print()} style={{ background: 'transparent', border: '1.5px solid #2a5c8f', color: '#2a5c8f', padding: '7px 16px', borderRadius: 3, fontSize: 12, fontWeight: 500, cursor: 'pointer', flexShrink: 0 }}>
              Print / Save PDF
            </button>
          </div>
          <hr style={{ border: 'none', borderTop: '1.5px solid #111', marginBottom: 12 }} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px', fontSize: 12.5, color: '#666', alignItems: 'center' }}>
            <span>{cvData.contact.location}</span>
            <span style={{ color: '#bbb' }}>·</span>
            <a href={`mailto:${cvData.contact.email}`} style={{ color: '#2a5c8f', textDecoration: 'none' }}>{cvData.contact.email}</a>
            <span style={{ color: '#bbb' }}>·</span>
            <span>{cvData.contact.phone}</span>
            <span style={{ color: '#bbb' }}>·</span>
            <a href={cvData.contact.linkedin} style={{ color: '#2a5c8f', textDecoration: 'none' }} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <Section title="Education">
          {cvData.education.map((ed, i) => <Entry key={i} title={ed.degree} subtitle={ed.institution} period={ed.period} />)}
        </Section>
        <Section title="Experience">
          {cvData.experience.map((exp, i) => <Entry key={i} title={`${exp.role} — ${exp.company}`} period={exp.period} bullets={exp.bullets} />)}
        </Section>
        <Section title="Projects">
          {cvData.projects.map((p, i) => <Entry key={i} title={p.title} description={p.description} />)}
        </Section>
        <Section title="Skills">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {cvData.skills.map((s, i) => (
              <span key={i} style={{ background: '#f0f4f8', border: '1px solid #dde5ee', fontSize: 12, fontWeight: 500, padding: '3px 11px', borderRadius: 3 }}>{s}</span>
            ))}
          </div>
        </Section>
        <Section title="Languages">
          <div style={{ display: 'flex', gap: 24 }}>
            {cvData.languages.map((l, i) => (
              <span key={i} style={{ fontSize: 13, color: '#444' }}><strong>{l.name}</strong> — {l.level}</span>
            ))}
          </div>
        </Section>

        <SubscribeSection />
        <CommentSection />
      </div>
    </div>
  );
}

export default App;