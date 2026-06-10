import { Mail } from 'lucide-react';

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);
const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer style={{
      background:'#050506', borderTop:'1px solid #232329',
      padding:'28px clamp(20px,5vw,80px)',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      flexWrap:'wrap', gap:'18px', position:'relative', overflow:'hidden',
    }}>
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:'1px',
        background:'linear-gradient(90deg, transparent, #E8112D, #FFC233, #1B49E0, transparent)',
        animation:'sweep 4s ease-in-out infinite',
      }}/>
      <style>{`@keyframes sweep { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>

      <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#56565F' }}>
        Sai Kumar Thota <span style={{color:'#E8112D'}}>·</span> Design Verification Engineer <span style={{color:'#E8112D'}}>·</span> 2026
      </span>

      <div style={{ display:'flex', gap:'14px' }}>
        {[
          { icon:<GithubIcon size={16}/>, href:'https://github.com/Saikumar-Thota' },
          { icon:<LinkedinIcon size={16}/>, href:'https://www.linkedin.com/in/saikumar-thota-2504b8370/' },
          { icon:<Mail size={16}/>, href:'mailto:saikumarthota120@gmail.com' },
        ].map((s, i) => (
          <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
            width:'34px', height:'34px', display:'flex', alignItems:'center', justifyContent:'center',
            background:'#FAFAF7', color:'#0A0A0C', borderRadius:'50%', transition:'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 0 14px rgba(232,17,45,0.5)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}
          >{s.icon}</a>
        ))}
      </div>

      <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color:'#56565F' }}>
        React · Three.js · GSAP
      </span>
    </footer>
  );
}
