import React, { useState, useRef, useEffect } from 'react'

const SYSTEM = `You are Atul Suryavanshi's AI portfolio assistant. Answer recruiter questions about Atul concisely and professionally.

Key facts:
- Unity Developer & AI Integration Engineer, 4+ years at Kiya.ai Mumbai
- Expert in: Unity 3D (C#), XR/VR (Oculus Quest), WebGL, Metaverse development
- AI skills: Generative AI, Azure STT/TTS, NLP, OCR automation, LLM integration
- Cloud: Azure Cognitive Services, AWS CloudFront, REST APIs
- Projects: Neo Banking Kiosk (GenAI+OCR+biometrics), Absaverse Metaverse (multiplayer), Bank of Maharashtra AI assistant (live production)
- Notable: Represented Kiya.ai at Startup Mahakumbh New Delhi; XR demo seen by Piyush Goyal & Amitabh Kant (G20 Sherpa)
- Education: PG Advanced Computing C-DAC (69.5%), B.E. Engineering (80.19%)
- Contact: atul20498@gmail.com, +91-7219418174, Airoli Navi Mumbai
- LinkedIn: linkedin.com/in/atul-suryavanshi-8b1a9b202
- Open to: Full-time roles, contracts, XR/Metaverse, AI integration, Unity development
Keep answers under 80 words. Be enthusiastic about Atul's work.`

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Atul's AI assistant. Ask me anything about his skills, projects, or experience! 👋" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async () => {
    const q = input.trim()
    if (!q || loading) return
    setInput('')
    setMessages(m => [...m, { role: 'user', content: q }])
    setLoading(true)

    try {
      const history = messages
        .filter(m => m.role !== 'system')
        .map(m => ({ role: m.role, content: m.content }))
      history.push({ role: 'user', content: q })

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 200,
          system: SYSTEM,
          messages: history,
        })
      })
      const data = await res.json()
      const reply = data.content?.[0]?.text || "Sorry, I couldn't respond right now."
      setMessages(m => [...m, { role: 'assistant', content: reply }])
    } catch {
      setMessages(m => [...m, { role: 'assistant', content: "Connection error. Please try again." }])
    }
    setLoading(false)
  }

  const CYAN = '#00f5ff'

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 30,
          width: '52px', height: '52px', borderRadius: 0,
          background: open ? 'rgba(0,245,255,0.15)' : 'rgba(0,245,255,0.1)',
          border: `1px solid ${CYAN}66`,
          color: CYAN, cursor: 'pointer', fontSize: '20px',
          clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
          boxShadow: open ? `0 0 30px ${CYAN}44` : 'none',
          transition: 'all 0.2s',
        }}
        title="Chat with AI about Atul"
      >
        {open ? '✕' : '🤖'}
      </button>

      {/* Chat window */}
      {open && (
        <div style={{
          position: 'fixed', bottom: '90px', right: '24px', zIndex: 30,
          width: 'min(360px, 92vw)',
          background: 'rgba(4,10,22,0.97)',
          border: `1px solid ${CYAN}33`,
          boxShadow: `0 0 40px rgba(0,245,255,0.15)`,
          display: 'flex', flexDirection: 'column',
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
        }}>
          {/* Header */}
          <div style={{
            padding: '10px 16px',
            borderBottom: `1px solid ${CYAN}22`,
            background: `linear-gradient(90deg, ${CYAN}0a, transparent)`,
          }}>
            <div style={{ fontSize: '10px', letterSpacing: '3px', color: CYAN, fontFamily: "'Orbitron'" }}>AI ASSISTANT</div>
            <div style={{ fontSize: '11px', color: '#445566', fontFamily: "'Space Mono'" }}>Ask about Atul's skills & experience</div>
          </div>

          {/* Messages */}
          <div style={{
            height: '260px', overflowY: 'auto', padding: '12px',
            display: 'flex', flexDirection: 'column', gap: '8px',
            scrollbarWidth: 'thin', scrollbarColor: `${CYAN}33 transparent`,
          }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                background: m.role === 'user' ? 'rgba(0,245,255,0.12)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${m.role === 'user' ? CYAN + '44' : '#334455'}`,
                padding: '8px 12px',
                fontSize: '12px', color: m.role === 'user' ? '#ddf4ff' : '#99bbcc',
                fontFamily: "'Rajdhani'", lineHeight: 1.5,
                clipPath: m.role === 'user'
                  ? 'polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)'
                  : 'polygon(0 0, 100% 0, 100% 100%, 6px 100%, 0 calc(100% - 6px))',
              }}>
                {m.content}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', color: CYAN, fontSize: '18px', letterSpacing: '4px' }}>···</div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{
            display: 'flex', gap: '6px', padding: '10px 12px',
            borderTop: `1px solid ${CYAN}22`,
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask about skills, projects..."
              style={{
                flex: 1, background: 'rgba(0,245,255,0.05)',
                border: `1px solid ${CYAN}33`, color: '#ddeeff',
                padding: '7px 10px', fontSize: '12px',
                fontFamily: "'Rajdhani'", outline: 'none',
                clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
              }}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              style={{
                background: input.trim() ? `${CYAN}22` : 'transparent',
                border: `1px solid ${input.trim() ? CYAN + '66' : '#334455'}`,
                color: input.trim() ? CYAN : '#334455',
                padding: '7px 12px', cursor: 'pointer', fontSize: '12px',
                fontFamily: "'Orbitron'", transition: 'all 0.15s',
                clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
              }}
            >▶</button>
          </div>
        </div>
      )}
    </>
  )
}
