import React, { useEffect, useState } from 'react'

const DATA = {
  about: {
    title: 'ABOUT ME',
    color: '#00f5ff',
    icon: '◈',
    content: () => (
      <div>
        <p style={p1}>
          Unity Developer &amp; AI Integration Engineer with <span style={hi('#00f5ff')}>4+ years</span> of
          experience delivering immersive XR applications, Metaverse platforms, and AI-powered enterprise systems.
        </p>
        <p style={p1}>
          Currently at <span style={hi('#00f5ff')}>Kiya.ai, Mumbai</span> — building next-gen banking kiosks,
          conversational AI assistants, and metaverse collaboration environments for enterprise clients across India and globally.
        </p>
        <Section title="EDUCATION">
          <Card color="#00f5ff">
            <div style={cardTitle}>PG – Advanced Computing (C-DAC)</div>
            <div style={cardSub}>ACTS Mumbai · Apr 2022 · 69.50%</div>
          </Card>
          <Card color="#00f5ff">
            <div style={cardTitle}>B.E. in Engineering</div>
            <div style={cardSub}>A.I.T.R.C., Vita · Mar 2022 · 80.19%</div>
          </Card>
        </Section>
        <Section title="PUBLIC RECOGNITION">
          <Card color="#ffd700">
            <div style={cardTitle}>Startup Mahakumbh 2024 — New Delhi</div>
            <div style={cardSub}>
              Represented Kiya.ai at one of India's largest startup events. Showcased immersive XR — Virtual Darshan of
              Shri Mata Vaishno Devi. Witnessed by <strong style={{color:'#ffd700'}}>Shri Piyush Goyal</strong> (Former
              Railway Minister) and <strong style={{color:'#ffd700'}}>Shri Amitabh Kant</strong> (India's G20 Sherpa &amp; former NITI Aayog CEO).
            </div>
          </Card>
        </Section>
      </div>
    )
  },
  skills: {
    title: 'SKILLS',
    color: '#ff00aa',
    icon: '⬡',
    content: () => (
      <div>
        {[
          { cat: '3D & XR PLATFORMS', color: '#ff00aa', skills: ['Unity 3D (C#)', 'Oculus Quest VR', 'WebGL', 'AR / MR', 'Metaverse Dev', 'Real-Time 3D', 'NVIDIA Omniverse*'] },
          { cat: 'AI & CONVERSATIONAL', color: '#00f5ff', skills: ['Generative AI', 'LLM Integration', 'NLP / Intent Recognition', 'Chatbot Dev', 'Azure STT / TTS', 'OCR Automation'] },
          { cat: 'CLOUD & APIs', color: '#ffd700', skills: ['Azure Cognitive Services', 'AWS CloudFront', 'REST API Integration', 'Cloud-Native Architectures'] },
          { cat: 'LANGUAGES', color: '#00ff88', skills: ['C# (Unity)', 'Python (ML)', 'C++', 'JavaScript'] },
          { cat: 'DEVOPS & AGILE', color: '#ff6600', skills: ['CI/CD', 'Git / SVN', 'UAT/PROD Deployment', 'Agile / Scrum', 'Performance Optimisation'] },
          { cat: 'FINTECH & HARDWARE', color: '#aa88ff', skills: ['Digital Banking Onboarding', 'KYC / DigiLocker', 'ATM/Kiosk Systems', 'Biometric / Scanner Integration'] },
        ].map(({ cat, color, skills }) => (
          <div key={cat} style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '3px', color, fontFamily: "'Orbitron'", marginBottom: '8px' }}>{cat}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {skills.map(s => (
                <span key={s} style={{
                  background: `${color}15`, border: `1px solid ${color}44`,
                  color: '#ddeeff', fontSize: '12px', padding: '3px 10px',
                  fontFamily: "'Rajdhani'", letterSpacing: '1px',
                  clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
                }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
        <p style={{...p1, fontSize:'11px', color:'#556677', marginTop:'8px'}}>* Actively expanding into Omniverse / USD pipelines</p>
      </div>
    )
  },
  projects: {
    title: 'PROJECTS',
    color: '#ffd700',
    icon: '◉',
    content: () => (
      <div>
        {[
          {
            name: 'Neo Banking Kiosk',
            tech: 'Unity 3D · GenAI · OCR · Azure · REST API',
            color: '#ffd700',
            client: 'Kiya.ai — Enterprise Banking',
            date: 'Oct 2024 – Present',
            desc: 'ATM-style immersive banking kiosk with GenAI chatbot, 3D humanoid avatar, full KYC onboarding, biometric hardware integration, and real-time customer journey portal.',
            link: null,
          },
          {
            name: 'Absaverse Metaverse Platform',
            tech: 'Unity 3D · Multiplayer · WebGL',
            color: '#00f5ff',
            client: 'Kiya.ai — Absa Group',
            date: 'Feb 2024 – Oct 2024',
            desc: 'Production multiplayer Metaverse with teleportation navigation, avatar interaction systems (sit/stand), and in-world media rendering (video, PDF, images).',
            link: null,
          },
          {
            name: 'Bank of Maharashtra AI Assistant',
            tech: 'Unity · Azure STT/TTS · NLP · WebGL',
            color: '#00ff88',
            client: 'Bank of Maharashtra',
            date: 'Oct 2023 – Feb 2024',
            desc: 'Live AI chatbot + 3D humanoid assistant inside BOM mobile banking app. Voice-driven banking with intent navigation for fund transfers, ATM locator, and support.',
            link: null,
          },
          {
            name: 'Virtual Darshan — Vaishno Devi',
            tech: 'Unity XR · Oculus Quest · Immersive',
            color: '#ff00aa',
            client: 'Kiya.ai — Startup Mahakumbh',
            date: '2024',
            desc: 'Immersive XR experience of Shri Mata Vaishno Devi shrine. Showcased at Startup Mahakumbh before senior ministers and national dignitaries.',
            link: null,
          },
        ].map(p => (
          <Card key={p.name} color={p.color} style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
              <div style={cardTitle}>{p.name}</div>
              <div style={{ fontSize: '10px', color: p.color, opacity: 0.7 }}>{p.date}</div>
            </div>
            <div style={{ fontSize: '10px', color: p.color, letterSpacing: '1.5px', marginBottom: '6px', fontFamily: "'Orbitron'" }}>{p.tech}</div>
            <div style={{ fontSize: '11px', color: '#88aacc', marginBottom: '6px', fontFamily: "'Space Mono'" }}>{p.client}</div>
            <div style={cardSub}>{p.desc}</div>
          </Card>
        ))}
      </div>
    )
  },
  achievements: {
    title: 'ACHIEVEMENTS',
    color: '#00ff88',
    icon: '★',
    content: () => (
      <div>
        {[
          { title: 'Production AI Banking Assistant', desc: 'Shipped live AI chatbot + 3D avatar inside Bank of Maharashtra\'s mobile app — serving thousands of customers across India.', color: '#00ff88' },
          { title: 'Neo Banking Kiosk — Full Build', desc: 'Built end-to-end Neo Banking Kiosk from scratch: GenAI + OCR + biometrics + REST APIs. Zero-touch digital account opening for a major Indian bank.', color: '#ffd700' },
          { title: 'Startup Mahakumbh Recognition', desc: 'Represented Kiya.ai at Startup Mahakumbh, New Delhi. XR product appreciated by Shri Piyush Goyal and India\'s G20 Sherpa Shri Amitabh Kant.', color: '#ff00aa' },
          { title: 'Absaverse Metaverse Deployment', desc: 'Delivered production-grade multiplayer Metaverse environment with real-time avatar interaction and in-world media — analog to NVIDIA Omniverse use cases.', color: '#00f5ff' },
          { title: 'Hands-Free Voice Banking', desc: 'Enabled fully voice-driven conversational banking via Azure STT/TTS in a live enterprise application — first of its kind for the client.', color: '#ff6600' },
          { title: '6+ Enterprise Clients Delivered', desc: 'Managed code and deployments across Bank of Maharashtra, Absa, Bank of Baroda, Bank of India, BPCL, and Vaishnodevi — all in production.', color: '#aa88ff' },
        ].map((a, i) => (
          <div key={i} style={{
            display: 'flex', gap: '12px', marginBottom: '14px', alignItems: 'flex-start',
            borderLeft: `2px solid ${a.color}44`, paddingLeft: '14px',
          }}>
            <div>
              <div style={{ ...cardTitle, color: a.color }}>{a.title}</div>
              <div style={cardSub}>{a.desc}</div>
            </div>
          </div>
        ))}
      </div>
    )
  },
  contact: {
    title: 'CONTACT',
    color: '#ff6600',
    icon: '⊕',
    content: () => (
      <div>
        <p style={{ ...p1, marginBottom: '24px' }}>
          Open to exciting opportunities in <span style={hi('#ff6600')}>XR, Metaverse, AI, and 3D platforms</span>.
          Let's build the future together.
        </p>
        {[
          { label: 'EMAIL', value: 'atul20498@gmail.com', href: 'mailto:atul20498@gmail.com', color: '#ff6600' },
          { label: 'PHONE', value: '+91-7219418174', href: 'tel:+917219418174', color: '#ffd700' },
          { label: 'LOCATION', value: 'Airoli, Navi Mumbai, India', href: null, color: '#00ff88' },
          { label: 'LINKEDIN', value: 'linkedin.com/in/atul-suryavanshi-8b1a9b202', href: 'https://linkedin.com/in/atul-suryavanshi-8b1a9b202', color: '#00f5ff' },
        ].map(c => (
          <Card key={c.label} color={c.color} style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '3px', color: c.color, fontFamily: "'Orbitron'", marginBottom: '4px' }}>{c.label}</div>
            {c.href
              ? <a href={c.href} target="_blank" rel="noreferrer" style={{ color: '#ddeeff', fontSize: '13px', textDecoration: 'none', fontFamily: "'Space Mono'" }}>{c.value}</a>
              : <div style={{ color: '#ddeeff', fontSize: '13px', fontFamily: "'Space Mono'" }}>{c.value}</div>
            }
          </Card>
        ))}
        <div style={{ marginTop: '24px', padding: '14px', border: '1px solid rgba(255,102,0,0.2)', background: 'rgba(255,102,0,0.05)' }}>
          <div style={{ fontSize: '10px', letterSpacing: '3px', color: '#ff6600', fontFamily: "'Orbitron'", marginBottom: '8px' }}>AVAILABLE FOR</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['Full-Time Roles', 'Contract Projects', 'XR / Metaverse', 'AI Integration', 'Unity Development', 'Startup / Innovation'].map(t => (
              <span key={t} style={{ background: 'rgba(255,102,0,0.1)', border: '1px solid rgba(255,102,0,0.3)', color: '#ffcc99', fontSize: '11px', padding: '3px 10px', fontFamily: "'Rajdhani'" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    )
  }
}

// Shared mini-components
const p1 = { fontSize: '13px', lineHeight: 1.7, color: '#99bbcc', marginBottom: '14px', fontFamily: "'Rajdhani'" }
const cardTitle = { fontSize: '13px', fontWeight: 600, color: '#ddeeff', marginBottom: '3px', fontFamily: "'Rajdhani'", letterSpacing: '1px' }
const cardSub = { fontSize: '12px', color: '#778899', lineHeight: 1.6, fontFamily: "'Rajdhani'" }
const hi = (c) => ({ color: c, fontWeight: 700 })

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: '10px', letterSpacing: '3px', color: '#446688', fontFamily: "'Orbitron'", marginBottom: '10px', paddingBottom: '4px', borderBottom: '1px solid rgba(0,245,255,0.1)' }}>{title}</div>
      {children}
    </div>
  )
}

function Card({ color, children, style = {} }) {
  return (
    <div style={{
      background: `${color}08`, border: `1px solid ${color}25`,
      padding: '12px 14px', marginBottom: '8px',
      clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))',
      ...style
    }}>
      {children}
    </div>
  )
}

export default function SectionPanel({ section, onClose }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 10) }, [])

  const data = DATA[section]
  if (!data) return null

  const handleClose = () => {
    setVisible(false)
    setTimeout(onClose, 250)
  }

  return (
    <div style={{
      position: 'fixed', right: 0, top: 0, bottom: 0,
      width: 'min(420px, 92vw)', zIndex: 20,
      transform: visible ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.28s cubic-bezier(0.22,1,0.36,1)',
      display: 'flex', flexDirection: 'column',
      background: 'linear-gradient(135deg, rgba(4,12,28,0.97) 0%, rgba(2,6,18,0.99) 100%)',
      borderLeft: `1px solid ${data.color}33`,
      backdropFilter: 'blur(16px)',
      boxShadow: `-20px 0 60px rgba(0,0,0,0.6), inset 1px 0 0 ${data.color}22`,
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 22px 14px',
        borderBottom: `1px solid ${data.color}22`,
        background: `linear-gradient(90deg, ${data.color}0a, transparent)`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: data.color, fontSize: '20px' }}>{data.icon}</span>
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '4px', color: data.color, fontFamily: "'Orbitron'", fontWeight: 700 }}>{data.title}</div>
            <div style={{ fontSize: '10px', color: '#334455', fontFamily: "'Space Mono'", letterSpacing: '1px' }}>ATUL SURYAVANSHI</div>
          </div>
        </div>
        <button
          onClick={handleClose}
          style={{
            background: 'transparent', border: `1px solid ${data.color}44`,
            color: data.color, cursor: 'pointer', width: '32px', height: '32px',
            fontFamily: "'Orbitron'", fontSize: '14px',
            clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)',
          }}
        >✕</button>
      </div>

      {/* Scrollable content */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '18px 22px',
        scrollbarWidth: 'thin', scrollbarColor: `${data.color}44 transparent`,
      }}>
        {data.content()}
      </div>

      {/* Footer scan line */}
      <div style={{
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${data.color}, transparent)`,
        opacity: 0.4, flexShrink: 0,
      }} />
    </div>
  )
}
