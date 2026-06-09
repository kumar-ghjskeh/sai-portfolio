import { useState } from 'react';
import { useScrollFadeUp } from '../hooks/useScrollAnimation';
import { Mail } from 'lucide-react';

const GithubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const ref = useScrollFadeUp();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 1500);
  };

  return (
    <section id="contact" ref={ref} style={{ background:'#0D1117' }}>
      <div className="container" style={{ maxWidth:'680px' }}>
        <span className="eyebrow">// CONTACT</span>
        <h2 className="section-heading" style={{ marginBottom:'12px' }}>Let's Build Silicon Together</h2>
        <p style={{ color:'#7A8FA6', fontSize:'15px', marginBottom:'48px', lineHeight:1.7 }}>
          Open to DV Engineer and RTL Verification roles. Currently targeting new-grad positions at semiconductor companies including NVIDIA, Intel, and Qualcomm.
        </p>

        <div style={{ background:'#080B12', border:'1px solid rgba(0,229,255,0.15)', borderRadius:'12px', padding:'36px', boxShadow:'0 0 40px rgba(0,229,255,0.05)' }}>
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
            {[
              { label:'Name', type:'text', name:'name', placeholder:'Your name' },
              { label:'Email', type:'email', name:'email', placeholder:'your@email.com' },
            ].map(field => (
              <div key={field.name}>
                <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#7A8FA6', display:'block', marginBottom:'8px' }}>{field.label}</label>
                <input type={field.type} name={field.name} placeholder={field.placeholder} required style={{
                  width:'100%', background:'#131B2E', border:'1px solid #1C2A3A', borderRadius:'6px',
                  padding:'12px 16px', color:'#E8EDF3', fontFamily:"'Inter',sans-serif", fontSize:'14px',
                  outline:'none', transition:'border-color 0.2s',
                }}
                onFocus={e => e.target.style.borderColor='#00E5FF'}
                onBlur={e => e.target.style.borderColor='#1C2A3A'}
                />
              </div>
            ))}

            <div>
              <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#7A8FA6', display:'block', marginBottom:'8px' }}>Subject</label>
              <select name="subject" style={{
                width:'100%', background:'#131B2E', border:'1px solid #1C2A3A', borderRadius:'6px',
                padding:'12px 16px', color:'#E8EDF3', fontFamily:"'Inter',sans-serif", fontSize:'14px', outline:'none',
              }}>
                <option>Job Opportunity</option>
                <option>Collaboration</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div>
              <label style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#7A8FA6', display:'block', marginBottom:'8px' }}>Message</label>
              <textarea name="message" rows="5" placeholder="Your message..." required style={{
                width:'100%', background:'#131B2E', border:'1px solid #1C2A3A', borderRadius:'6px',
                padding:'12px 16px', color:'#E8EDF3', fontFamily:"'Inter',sans-serif", fontSize:'14px',
                resize:'vertical', outline:'none', transition:'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor='#00E5FF'}
              onBlur={e => e.target.style.borderColor='#1C2A3A'}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent:'center', fontSize:'14px', letterSpacing:'0.1em' }} disabled={status !== 'idle'}>
              {status === 'idle' && '[ SEND MESSAGE ]'}
              {status === 'sending' && '[ SENDING... ]'}
              {status === 'sent' && '[ SENT ✓ ]'}
            </button>
          </form>
        </div>

        <div style={{ display:'flex', gap:'16px', marginTop:'32px', flexWrap:'wrap' }}>
          {[
            { icon:<Mail size={14}/>, text:'saikumarthota120@gmail.com', href:'mailto:saikumarthota120@gmail.com' },
            { icon:<LinkedinIcon />, text:'linkedin.com/in/saikumar-thota', href:'https://www.linkedin.com/in/saikumar-thota-2504b8370/' },
            { icon:<GithubIcon />, text:'github.com/Saikumar-Thota', href:'https://github.com/Saikumar-Thota' },
          ].map(pill => (
            <a key={pill.text} href={pill.href} style={{
              display:'flex', alignItems:'center', gap:'8px',
              padding:'10px 18px', borderRadius:'6px', border:'1px solid #1C2A3A',
              color:'#7A8FA6', fontFamily:"'JetBrains Mono',monospace", fontSize:'12px',
              textDecoration:'none', transition:'border-color 0.2s, color 0.2s, background 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='#00E5FF'; e.currentTarget.style.color='#00E5FF'; e.currentTarget.style.background='rgba(0,229,255,0.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='#1C2A3A'; e.currentTarget.style.color='#7A8FA6'; e.currentTarget.style.background='transparent'; }}
            >{pill.icon}{pill.text}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
