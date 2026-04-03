import { useEffect, useRef, useState } from "react";

const NepalFlag = ({ size = 80 }) => (
  <svg width={size} height={size * 1.18} viewBox="0 0 70 83" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="3" y1="2" x2="3" y2="81" stroke="#C8963E" strokeWidth="3" strokeLinecap="round"/>
    <polygon points="3,8 64,42 3,76" fill="#B72B2B"/>
    <polygon points="3,8 48,8 3,42" fill="#B72B2B"/>
    <polygon points="3,8 64,42 3,76" fill="none" stroke="#003893" strokeWidth="2"/>
    <polygon points="3,8 48,8 3,42" fill="none" stroke="#003893" strokeWidth="2"/>
    {/* Moon */}
    <g transform="translate(12,15)">
      <circle cx="9" cy="7" r="7.5" fill="white" opacity="0.95"/>
      <circle cx="14" cy="5" r="6.5" fill="#B72B2B"/>
      {[0,45,90,135,180,225,270,315].map((a,i) => (
        <circle key={i} cx={9 + 9*Math.cos(a*Math.PI/180)} cy={7 + 9*Math.sin(a*Math.PI/180)} r="1.2" fill="white" opacity="0.9"/>
      ))}
      <circle cx="9" cy="7" r="1" fill="white" opacity="0.8"/>
    </g>
    {/* Sun */}
    <g transform="translate(6,40)">
      <circle cx="14" cy="17" r="9.5" fill="white" opacity="0.95"/>
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
        <line key={i}
          x1={14 + 11*Math.cos(a*Math.PI/180)} y1={17 + 11*Math.sin(a*Math.PI/180)}
          x2={14 + 15*Math.cos(a*Math.PI/180)} y2={17 + 15*Math.sin(a*Math.PI/180)}
          stroke="white" strokeWidth="1.4" opacity="0.9"/>
      ))}
    </g>
  </svg>
);

const CANLogo = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill="url(#logoGrad)" stroke="#C8963E" strokeWidth="1.5"/>
    <defs>
      <radialGradient id="logoGrad" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#8B1A1A"/>
        <stop offset="100%" stopColor="#1a0a0a"/>
      </radialGradient>
    </defs>
    {/* Laurel left */}
    <path d="M10 44 Q14 36 10 28 Q18 32 16 42Z" fill="#C8963E" opacity="0.7"/>
    <path d="M14 48 Q16 40 12 32 Q20 36 18 46Z" fill="#C8963E" opacity="0.6"/>
    {/* Laurel right */}
    <path d="M54 44 Q50 36 54 28 Q46 32 48 42Z" fill="#C8963E" opacity="0.7"/>
    <path d="M50 48 Q48 40 52 32 Q44 36 46 46Z" fill="#C8963E" opacity="0.6"/>
    {/* Bat */}
    <rect x="19" y="14" width="8" height="22" rx="4" fill="#F0C878" transform="rotate(-12 23 26)"/>
    <rect x="20" y="33" width="6" height="9" rx="1.5" fill="#C8963E" transform="rotate(-12 23 37)"/>
    {/* Ball */}
    <circle cx="40" cy="30" r="10" fill="#CC3333"/>
    <path d="M32 25 Q40 30 48 25" stroke="#FF9999" strokeWidth="1.2" fill="none"/>
    <path d="M32 35 Q40 30 48 35" stroke="#FF9999" strokeWidth="1.2" fill="none"/>
    <path d="M35 21 Q40 30 35 39" stroke="#FF9999" strokeWidth="0.8" fill="none"/>
    <path d="M45 21 Q40 30 45 39" stroke="#FF9999" strokeWidth="0.8" fill="none"/>
    {/* CAN text */}
    <text x="32" y="57" textAnchor="middle" fontFamily="serif" fontSize="7" fontWeight="bold" fill="#C8963E" letterSpacing="2">CAN</text>
  </svg>
);

export default function Home() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const animRef = useRef(null);
  const particlesRef = useRef([]);
  const ballsRef = useRef([]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);

    // Canvas particle system
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Stars
    particlesRef.current = Array.from({ length: 160 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.2,
      op: Math.random(),
      speed: Math.random() * 0.008 + 0.002,
      phase: Math.random() * Math.PI * 2,
    }));

    // Cricket balls floating
    ballsRef.current = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 6 + Math.random() * 8,
      op: 0.06 + Math.random() * 0.1,
      spin: 0,
      spinSpeed: (Math.random() - 0.5) * 0.02,
    }));

    let t = 0;
    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Stars
      particlesRef.current.forEach(p => {
        const pulse = Math.sin(t * p.speed * 60 + p.phase);
        const op = 0.2 + p.op * 0.6 * ((pulse + 1) / 2);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,245,220,${op})`;
        ctx.fill();
      });

      // Floating cricket balls
      ballsRef.current.forEach(b => {
        b.x += b.vx; b.y += b.vy; b.spin += b.spinSpeed;
        if (b.x < -20) b.x = canvas.width + 20;
        if (b.x > canvas.width + 20) b.x = -20;
        if (b.y < -20) b.y = canvas.height + 20;
        if (b.y > canvas.height + 20) b.y = -20;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.spin);
        ctx.globalAlpha = b.op;
        const grad = ctx.createRadialGradient(-b.r * 0.3, -b.r * 0.3, 0, 0, 0, b.r);
        grad.addColorStop(0, "#e05555");
        grad.addColorStop(1, "#6b0f0f");
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = "rgba(255,150,150,0.4)";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.r, b.r * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Mouse glow
      const gx = ctx.createRadialGradient(
        window._mx || canvas.width/2, window._my || canvas.height/2, 0,
        window._mx || canvas.width/2, window._my || canvas.height/2, 200
      );
      gx.addColorStop(0, "rgba(200,150,62,0.04)");
      gx.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gx;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    const mm = (e) => { window._mx = e.clientX; window._my = e.clientY; };
    window.addEventListener("mousemove", mm);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", mm);
    };
  }, []);

  // Counter animation
  const useCounter = (target, duration = 2000) => {
    const [val, setVal] = useState(0);
    const ref = useRef(null);
    useEffect(() => {
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          let start = null;
          const step = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            setVal(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
            else setVal(target);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      }, { threshold: 0.5 });
      if (ref.current) obs.observe(ref.current);
      return () => obs.disconnect();
    }, [target, duration]);
    return [val, ref];
  };

  const [c1, r1] = useCounter(1946);
  const [c2, r2] = useCounter(47);
  const [c3, r3] = useCounter(32);
  const [c4, r4] = useCounter(128);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(160deg, #060d1a 0%, #0a1628 40%, #110a14 100%)",
      fontFamily: "'Raleway', sans-serif",
      color: "#F8F4EE",
      overflowX: "hidden",
      position: "relative",
    },
    canvas: {
      position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
    },
    nav: {
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 48px",
      background: "linear-gradient(to bottom, rgba(6,13,26,0.96) 0%, rgba(6,13,26,0) 100%)",
      backdropFilter: "blur(10px)",
    },
    navLogo: {
      fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
      fontSize: "18px", fontWeight: "700",
      background: "linear-gradient(90deg, #F0C060, #C8963E)",
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
      letterSpacing: "0.12em",
    },
    navLinks: { display: "flex", gap: "32px", alignItems: "center" },
    navLink: {
      fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase",
      color: "rgba(248,244,238,0.6)", textDecoration: "none",
      transition: "color 0.25s", cursor: "pointer",
    },
    navBtn: {
      padding: "8px 22px",
      border: "1px solid rgba(200,150,62,0.5)",
      background: "transparent",
      color: "#C8963E", fontSize: "11px", letterSpacing: "0.15em",
      textTransform: "uppercase", borderRadius: "2px", cursor: "pointer",
      fontFamily: "'Raleway', sans-serif",
      transition: "all 0.25s",
    },
    hero: {
      position: "relative", zIndex: 1,
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "120px 24px 80px",
      textAlign: "center",
    },
    flagNav: {
      position: "absolute", top: "80px", right: "48px",
      animation: "flagWave 4s ease-in-out infinite",
      transformOrigin: "top left",
      filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.6))",
    },
    badge: {
      display: "inline-flex", alignItems: "center", gap: "8px",
      padding: "6px 16px",
      border: "1px solid rgba(200,150,62,0.3)",
      borderRadius: "20px",
      fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase",
      color: "#C8963E",
      background: "rgba(200,150,62,0.06)",
      marginBottom: "24px",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0)" : "translateY(12px)",
      transition: "all 0.8s ease",
    },
    logoRow: {
      display: "flex", alignItems: "center", justifyContent: "center", gap: "20px",
      marginBottom: "32px",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.9s ease 0.1s",
    },
    orgText: { textAlign: "left" },
    orgName: {
      fontFamily: "'Cinzel', serif",
      fontSize: "12px", letterSpacing: "0.12em",
      color: "#C8963E", lineHeight: "1.4",
    },
    orgBig: {
      fontFamily: "'Cinzel', serif",
      fontSize: "18px", fontWeight: "700",
      color: "#F8F4EE", letterSpacing: "0.08em",
    },
    divider: {
      width: "1px", height: "48px",
      background: "linear-gradient(to bottom, transparent, rgba(200,150,62,0.4), transparent)",
    },
    headline: {
      fontFamily: "'Cinzel', serif",
      fontSize: "clamp(40px, 8vw, 88px)",
      fontWeight: "800",
      lineHeight: "1.0",
      letterSpacing: "-0.01em",
      marginBottom: "16px",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0)" : "translateY(30px)",
      transition: "all 1s ease 0.2s",
    },
    headlineGrad: {
      background: "linear-gradient(135deg, #F0C060 0%, #C8963E 40%, #e05555 100%)",
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
      display: "block",
    },
    headlineWhite: { display: "block", color: "#F8F4EE" },
    tagline: {
      fontSize: "12px", letterSpacing: "0.35em", textTransform: "uppercase",
      color: "rgba(168,152,128,0.8)",
      marginBottom: "48px",
      opacity: loaded ? 1 : 0,
      transition: "all 1s ease 0.35s",
    },
    goldBar: {
      width: "80px", height: "1px",
      background: "linear-gradient(90deg, transparent, #C8963E, transparent)",
      margin: "0 auto 48px",
      opacity: loaded ? 1 : 0, transition: "all 1s ease 0.4s",
    },
    statsRow: {
      display: "flex", gap: "0",
      marginBottom: "56px",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0)" : "translateY(20px)",
      transition: "all 1s ease 0.5s",
      border: "1px solid rgba(200,150,62,0.12)",
      borderRadius: "4px",
      overflow: "hidden",
    },
    statBox: {
      padding: "24px 40px",
      borderRight: "1px solid rgba(200,150,62,0.12)",
      textAlign: "center",
      background: "rgba(255,255,255,0.02)",
    },
    statNum: {
      fontFamily: "'Cinzel', serif",
      fontSize: "28px", fontWeight: "600",
      color: "#F0C060", display: "block",
    },
    statLabel: {
      fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase",
      color: "rgba(168,152,128,0.7)", marginTop: "4px",
    },
    ctaRow: {
      display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0)" : "translateY(20px)",
      transition: "all 1s ease 0.65s",
    },
    btnPrimary: {
      padding: "15px 40px",
      background: "linear-gradient(135deg, #B72B2B, #8B1A1A)",
      color: "#F8F4EE", border: "none",
      fontFamily: "'Raleway', sans-serif",
      fontSize: "12px", fontWeight: "600", letterSpacing: "0.2em",
      textTransform: "uppercase", borderRadius: "2px", cursor: "pointer",
      boxShadow: "0 4px 24px rgba(183,43,43,0.4)",
      transition: "all 0.25s",
    },
    btnSecondary: {
      padding: "15px 40px",
      background: "transparent",
      color: "#C8963E",
      border: "1px solid rgba(200,150,62,0.45)",
      fontFamily: "'Raleway', sans-serif",
      fontSize: "12px", fontWeight: "600", letterSpacing: "0.2em",
      textTransform: "uppercase", borderRadius: "2px", cursor: "pointer",
      transition: "all 0.25s",
    },
    scrollHint: {
      position: "absolute", bottom: "32px",
      display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
      opacity: loaded ? 1 : 0, transition: "opacity 1s ease 1.2s",
    },
    scrollText: {
      fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase",
      color: "rgba(168,152,128,0.6)",
    },
    // Ground oval
    ground: {
      position: "absolute", bottom: 0, left: "50%",
      transform: "translateX(-50%)",
      width: "800px", height: "300px",
      borderRadius: "50% 50% 0 0 / 60% 60% 0 0",
      background: "radial-gradient(ellipse at 50% 100%, rgba(30,80,30,0.25) 0%, transparent 70%)",
      pointerEvents: "none",
    },
    // Stumps
    stumpsL: {
      position: "absolute", bottom: "40px", left: "calc(50% - 180px)",
      display: "flex", gap: "5px", alignItems: "flex-end",
    },
    stumpsR: {
      position: "absolute", bottom: "40px", right: "calc(50% - 180px)",
      display: "flex", gap: "5px", alignItems: "flex-end",
    },
    stump: {
      width: "4px", borderRadius: "1px 1px 0 0",
      background: "linear-gradient(to bottom, #f0e0c0, #a08040)",
      opacity: 0.35,
    },
    // Section
    section: {
      position: "relative", zIndex: 1,
      padding: "80px 48px",
      borderTop: "1px solid rgba(200,150,62,0.1)",
    },
    sectionInner: { maxWidth: "1100px", margin: "0 auto" },
    sectionLabel: {
      fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase",
      color: "#C8963E", marginBottom: "10px",
    },
    sectionTitle: {
      fontFamily: "'Cinzel', serif", fontSize: "26px", fontWeight: "600",
      color: "#F8F4EE", marginBottom: "40px",
    },
    matchBanner: {
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: "20px",
      padding: "24px 32px",
      background: "linear-gradient(135deg, rgba(139,26,26,0.4), rgba(17,34,68,0.6))",
      border: "1px solid rgba(200,150,62,0.2)",
      borderRadius: "4px", marginBottom: "40px",
      position: "relative",
    },
    matchTag: {
      position: "absolute", top: "10px", right: "16px",
      fontSize: "8px", letterSpacing: "0.2em", color: "#C8963E",
    },
    teamName: {
      fontFamily: "'Cinzel', serif", fontSize: "20px", fontWeight: "600",
    },
    vsBadge: {
      fontSize: "11px", letterSpacing: "0.1em",
      padding: "5px 12px",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: "2px", color: "rgba(168,152,128,0.8)",
    },
    matchInfo: {
      fontSize: "12px", color: "rgba(168,152,128,0.8)", lineHeight: "2",
    },
    newsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "20px",
    },
    newsCard: {
      padding: "24px",
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(200,150,62,0.1)",
      borderRadius: "3px",
      cursor: "pointer",
      transition: "all 0.3s",
      position: "relative", overflow: "hidden",
    },
    newsTag: {
      fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase",
      color: "#C8963E", marginBottom: "10px",
    },
    newsHeadline: {
      fontFamily: "'Cinzel', serif", fontSize: "14px", lineHeight: "1.6",
      color: "#F8F4EE", marginBottom: "12px",
    },
    newsMeta: { fontSize: "11px", color: "rgba(168,152,128,0.6)" },
    footer: {
      position: "relative", zIndex: 1,
      padding: "24px 48px",
      borderTop: "1px solid rgba(200,150,62,0.08)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      fontSize: "11px", color: "rgba(168,152,128,0.5)",
    },
  };

  const newsItems = [
    { tag: "Match Report", title: "Nepal defeats UAE 2-1 in thrilling T20 series", date: "March 28, 2026" },
    { tag: "Squad News", title: "National squad announced for Asia Cup Qualifiers 2026", date: "March 20, 2026" },
    { tag: "Player Spotlight", title: "Sandeep Lamichhane returns to lead bowling attack", date: "March 14, 2026" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800&family=Raleway:wght@300;400;500;600&display=swap');
        @keyframes flagWave { 0%,100%{transform:rotate(-1.5deg);}50%{transform:rotate(1.8deg);} }
        @keyframes scrollPulse { 0%,100%{opacity:0.4;transform:scaleY(0.85);}50%{opacity:1;transform:scaleY(1);} }
        @keyframes ballOrbit { 0%{transform:rotate(0deg) translateX(180px);}100%{transform:rotate(360deg) translateX(180px);} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .nav-link:hover { color: #C8963E !important; }
        .nav-btn:hover { background: rgba(200,150,62,0.1) !important; }
        .stat-box:last-child { border-right: none !important; }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(183,43,43,0.6) !important; }
        .btn-secondary:hover { background: rgba(200,150,62,0.08) !important; border-color: #C8963E !important; transform: translateY(-3px); }
        .news-card:hover { background: rgba(255,255,255,0.05) !important; transform: translateY(-4px); border-color: rgba(200,150,62,0.25) !important; }
        .news-card::after { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,#B72B2B,#C8963E); transform:scaleX(0); transform-origin:left; transition:transform 0.35s; }
        .news-card:hover::after { transform:scaleX(1); }
        .scroll-line { width:1px; height:36px; background:linear-gradient(to bottom,#C8963E,transparent); animation:scrollPulse 2s ease-in-out infinite; }
      `}</style>

      <div style={styles.page}>
        <canvas ref={canvasRef} style={styles.canvas}/>

        {/* NAV */}
        <nav style={styles.nav}>
          <div style={styles.navLogo}>CAN</div>
          <div style={styles.navLinks}>
            {["Players","Matches","News","Rankings","About"].map(l => (
              <span key={l} className="nav-link" style={styles.navLink}>{l}</span>
            ))}
          </div>
          <button className="nav-btn" style={styles.navBtn}>Admin Login</button>
        </nav>

        {/* HERO */}
        <section style={styles.hero}>
          {/* Nepal Flag — top right */}
          <div style={styles.flagNav}>
            <NepalFlag size={72}/>
          </div>

          {/* Ground & Stumps */}
          <div style={styles.ground}/>
          <div style={styles.stumpsL}>
            <div style={{...styles.stump, height:"50px"}}/>
            <div style={{...styles.stump, height:"54px"}}/>
            <div style={{...styles.stump, height:"50px"}}/>
          </div>
          <div style={styles.stumpsR}>
            <div style={{...styles.stump, height:"50px"}}/>
            <div style={{...styles.stump, height:"54px"}}/>
            <div style={{...styles.stump, height:"50px"}}/>
          </div>

          {/* ICC badge */}
          <div style={styles.badge}>
            <span style={{width:"5px",height:"5px",borderRadius:"50%",background:"#C8963E",display:"inline-block"}}/>
            ICC Full Member · Est. 1946
          </div>

          {/* Logo + Name */}
          <div style={styles.logoRow}>
            <NepalFlag size={52}/>
            <div style={styles.divider}/>
            <CANLogo size={64}/>
            <div style={styles.divider}/>
            <div style={styles.orgText}>
              <div style={styles.orgName}>Cricket Association of</div>
              <div style={styles.orgBig}>Nepal</div>
            </div>
          </div>

          {/* Headline */}
          <h1 style={styles.headline}>
            <span style={styles.headlineGrad}>Cricket</span>
            <span style={styles.headlineWhite}>Nepal</span>
          </h1>
          <p style={styles.tagline}>Pride · Passion · Performance · Glory</p>
          <div style={styles.goldBar}/>

          {/* Stats */}
          <div style={styles.statsRow}>
            {[
              { ref: r1, val: c1, label: "Est. Year" },
              { ref: r2, val: c2, label: "ICC Members" },
              { ref: r3, val: c3, label: "Int'l Players" },
              { ref: r4, val: c4, label: "Matches Played", last: true },
            ].map(({ ref, val, label, last }) => (
              <div ref={ref} key={label} className="stat-box" style={{...styles.statBox, ...(last ? {borderRight:"none"} : {})}}>
                <span style={styles.statNum}>{val}</span>
                <span style={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={styles.ctaRow}>
            <button className="btn-primary" style={styles.btnPrimary}>View Squad</button>
            <button className="btn-secondary" style={styles.btnSecondary}>Fixtures & Results</button>
          </div>

          {/* Scroll */}
          <div style={styles.scrollHint}>
            <span style={styles.scrollText}>Scroll</span>
            <div className="scroll-line"/>
          </div>
        </section>

        {/* NEWS & MATCHES */}
        <section style={styles.section}>
          <div style={styles.sectionInner}>
            {/* Match Banner */}
            <div style={styles.sectionLabel}>Next Match</div>
            <div style={styles.matchBanner}>
              <span style={styles.matchTag}>UPCOMING</span>
              <div style={{display:"flex",alignItems:"center",gap:"20px"}}>
                <div style={{...styles.teamName,color:"#e8d090"}}>🇳🇵 Nepal</div>
                <div style={styles.vsBadge}>VS</div>
                <div style={{...styles.teamName,color:"#90b8e8"}}>🇦🇪 UAE</div>
              </div>
              <div style={styles.matchInfo}>
                <div>T20 International</div>
                <div>TU Ground, Kirtipur</div>
                <div style={{color:"#C8963E",fontWeight:"600"}}>April 15, 2026</div>
              </div>
            </div>

            {/* News */}
            <div style={styles.sectionLabel}>Latest</div>
            <div style={{...styles.sectionTitle}}>News & Updates</div>
            <div style={styles.newsGrid}>
              {newsItems.map((n, i) => (
                <div key={i} className="news-card" style={styles.newsCard}>
                  <div style={styles.newsTag}>{n.tag}</div>
                  <div style={styles.newsHeadline}>{n.title}</div>
                  <div style={styles.newsMeta}>{n.date} · CAN Media</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <span>© 2026 Cricket Association of Nepal</span>
          <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
            <CANLogo size={22}/>
            <span style={{color:"rgba(200,150,62,0.4)"}}>Affiliated with ICC · ACC</span>
          </div>
        </footer>
      </div>
    </>
  );
}