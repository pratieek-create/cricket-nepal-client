import { useState, useEffect, useRef } from "react";

const NepalFlag = ({ size = 90 }) => (
  <svg width={size} height={size * 1.18} viewBox="0 0 70 83" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="3" y1="2" x2="3" y2="81" stroke="#C8963E" strokeWidth="3" strokeLinecap="round"/>
    <polygon points="3,8 64,42 3,76" fill="#B72B2B"/>
    <polygon points="3,8 48,8 3,42" fill="#B72B2B"/>
    <polygon points="3,8 64,42 3,76" fill="none" stroke="#003893" strokeWidth="2"/>
    <polygon points="3,8 48,8 3,42" fill="none" stroke="#003893" strokeWidth="2"/>
    <g transform="translate(12,15)">
      <circle cx="9" cy="7" r="7.5" fill="white" opacity="0.95"/>
      <circle cx="14" cy="5" r="6.5" fill="#B72B2B"/>
      {[0,45,90,135,180,225,270,315].map((a,i) => (
        <circle key={i} cx={9 + 9*Math.cos(a*Math.PI/180)} cy={7 + 9*Math.sin(a*Math.PI/180)} r="1.2" fill="white" opacity="0.9"/>
      ))}
      <circle cx="9" cy="7" r="1" fill="white" opacity="0.8"/>
    </g>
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

const CANLogo = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="30" fill="url(#lg2)" stroke="#C8963E" strokeWidth="1.5"/>
    <defs>
      <radialGradient id="lg2" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#8B1A1A"/>
        <stop offset="100%" stopColor="#150a0a"/>
      </radialGradient>
    </defs>
    <path d="M10 44 Q14 36 10 28 Q18 32 16 42Z" fill="#C8963E" opacity="0.7"/>
    <path d="M14 48 Q16 40 12 32 Q20 36 18 46Z" fill="#C8963E" opacity="0.6"/>
    <path d="M54 44 Q50 36 54 28 Q46 32 48 42Z" fill="#C8963E" opacity="0.7"/>
    <path d="M50 48 Q48 40 52 32 Q44 36 46 46Z" fill="#C8963E" opacity="0.6"/>
    <rect x="19" y="14" width="8" height="22" rx="4" fill="#F0C878" transform="rotate(-12 23 26)"/>
    <rect x="20" y="33" width="6" height="9" rx="1.5" fill="#C8963E" transform="rotate(-12 23 37)"/>
    <circle cx="40" cy="30" r="10" fill="#CC3333"/>
    <path d="M32 25 Q40 30 48 25" stroke="#FF9999" strokeWidth="1.2" fill="none"/>
    <path d="M32 35 Q40 30 48 35" stroke="#FF9999" strokeWidth="1.2" fill="none"/>
    <text x="32" y="57" textAnchor="middle" fontFamily="serif" fontSize="7" fontWeight="bold" fill="#C8963E" letterSpacing="2">CAN</text>
  </svg>
);

export default function Login() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [status, setStatus] = useState(null); // null | 'loading' | 'error' | 'success'
  const [errorMsg, setErrorMsg] = useState("");
  const [focused, setFocused] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      op: Math.random(),
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.006 + 0.002,
    }));

    // Orbiting balls
    const orbs = Array.from({ length: 3 }, (_, i) => ({
      angle: (i / 3) * Math.PI * 2,
      radius: 260 + Math.random() * 80,
      r: 4 + Math.random() * 5,
      speed: 0.003 + Math.random() * 0.002,
      op: 0.08 + Math.random() * 0.1,
    }));

    let t = 0;
    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Gradient bg
      const grad = ctx.createRadialGradient(
        canvas.width * 0.25, canvas.height * 0.5, 0,
        canvas.width * 0.25, canvas.height * 0.5, canvas.width * 0.6
      );
      grad.addColorStop(0, "rgba(139,26,26,0.06)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      particles.forEach(p => {
        const pulse = Math.sin(t * p.speed * 60 + p.phase);
        const op = 0.15 + p.op * 0.55 * ((pulse + 1) / 2);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,245,220,${op})`;
        ctx.fill();
      });

      // Orbiting cricket balls
      const cx = canvas.width * 0.28, cy = canvas.height * 0.5;
      orbs.forEach(o => {
        o.angle += o.speed;
        const x = cx + Math.cos(o.angle) * o.radius;
        const y = cy + Math.sin(o.angle) * o.radius * 0.4;
        ctx.save();
        ctx.globalAlpha = o.op;
        const bg = ctx.createRadialGradient(x - o.r * 0.3, y - o.r * 0.3, 0, x, y, o.r);
        bg.addColorStop(0, "#e05555");
        bg.addColorStop(1, "#6b0f0f");
        ctx.beginPath();
        ctx.arc(x, y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.restore();
      });

      // Gold seam lines
      ctx.save();
      ctx.globalAlpha = 0.025;
      ctx.strokeStyle = "#C8963E";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 5; i++) {
        const yy = (canvas.height / 5) * i + (t * 8 % (canvas.height / 5));
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.lineTo(canvas.width, yy);
        ctx.stroke();
      }
      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      // Replace with: const { data } = await API.post('/auth/login', form);
      await new Promise(r => setTimeout(r, 1500));

      // Demo: simulate error for wrong password
      if (form.password.length < 6) {
        setStatus("error");
        setErrorMsg("Invalid email or password. Please try again.");
        return;
      }

      setStatus("success");
      // On success: login(data); navigate('/admin');
    } catch (err) {
      setStatus("error");
      setErrorMsg(err?.response?.data?.message || "Login failed. Please try again.");
    }
  };

  const s = {
    root: {
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #060d1a 0%, #0a1628 50%, #0e0812 100%)",
      fontFamily: "'Raleway', sans-serif", color: "#F8F4EE",
      position: "relative", overflow: "hidden", padding: "20px",
    },
    canvas: { position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" },
    card: {
      position: "relative", zIndex: 1,
      display: "flex",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(200,150,62,0.15)",
      width: "100%", maxWidth: "780px",
      opacity: loaded ? 1 : 0,
      transform: loaded ? "translateY(0) scale(1)" : "translateY(24px) scale(0.98)",
      transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
    },
    left: {
      width: "320px", flexShrink: 0,
      background: "linear-gradient(160deg, #4a0f0f 0%, #1a0a1a 40%, #0a1220 100%)",
      padding: "48px 36px",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      borderRight: "1px solid rgba(200,150,62,0.15)",
      position: "relative", overflow: "hidden",
    },
    leftGrid: {
      position: "absolute", inset: 0, opacity: 0.06,
      backgroundImage: `repeating-linear-gradient(0deg, #C8963E 0, #C8963E 1px, transparent 1px, transparent 40px),
                        repeating-linear-gradient(90deg, #C8963E 0, #C8963E 1px, transparent 1px, transparent 40px)`,
    },
    leftGlow: {
      position: "absolute", top: "20%", left: "50%",
      transform: "translate(-50%,-50%)",
      width: "200px", height: "200px",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(183,43,43,0.2) 0%, transparent 70%)",
      pointerEvents: "none",
    },
    flagWrap: {
      animation: "flagWave 4.5s ease-in-out infinite",
      transformOrigin: "top center",
      filter: "drop-shadow(0 6px 20px rgba(0,0,0,0.7))",
      marginBottom: "24px",
      position: "relative", zIndex: 1,
    },
    logoCircle: {
      width: "80px", height: "80px", borderRadius: "50%",
      border: "1.5px solid rgba(200,150,62,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 0 32px rgba(200,150,62,0.2), inset 0 0 24px rgba(0,0,0,0.4)",
      marginBottom: "20px",
      position: "relative", zIndex: 1,
    },
    leftTitle: {
      fontFamily: "'Cinzel', serif",
      fontSize: "16px", fontWeight: "700",
      textAlign: "center", lineHeight: "1.4",
      color: "#F0C060", letterSpacing: "0.06em",
      position: "relative", zIndex: 1, marginBottom: "6px",
    },
    leftSub: {
      fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase",
      color: "rgba(168,152,128,0.7)", textAlign: "center",
      position: "relative", zIndex: 1, marginBottom: "20px",
    },
    goldBar: {
      width: "48px", height: "1px",
      background: "linear-gradient(90deg, transparent, #C8963E, transparent)",
      margin: "0 auto 20px",
      position: "relative", zIndex: 1,
    },
    leftDesc: {
      fontSize: "12px", lineHeight: "1.9", textAlign: "center",
      color: "rgba(248,244,238,0.5)",
      position: "relative", zIndex: 1, marginBottom: "24px",
    },
    badges: { display: "flex", gap: "8px", position: "relative", zIndex: 1 },
    badge: {
      fontSize: "9px", letterSpacing: "0.14em",
      padding: "4px 10px", borderRadius: "2px",
      border: "1px solid rgba(200,150,62,0.25)",
      color: "#C8963E", background: "rgba(200,150,62,0.07)",
    },
    right: {
      flex: 1,
      background: "rgba(8,14,28,0.98)",
      padding: "48px 44px",
      display: "flex", flexDirection: "column", justifyContent: "center",
    },
    formTag: {
      fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase",
      color: "#C8963E", marginBottom: "8px",
    },
    formTitle: {
      fontFamily: "'Cinzel', serif",
      fontSize: "26px", fontWeight: "700",
      color: "#F8F4EE", marginBottom: "6px",
    },
    formSub: {
      fontSize: "13px", color: "rgba(168,152,128,0.7)",
      marginBottom: "36px", lineHeight: "1.5",
    },
    fieldWrap: { marginBottom: "20px" },
    label: {
      display: "block", fontSize: "10px", letterSpacing: "0.18em",
      textTransform: "uppercase", color: "rgba(168,152,128,0.7)",
      marginBottom: "8px",
    },
    inputWrap: { position: "relative" },
    input: (name) => ({
      width: "100%", padding: "13px 44px 13px 16px",
      background: focused === name ? "rgba(200,150,62,0.05)" : "rgba(255,255,255,0.03)",
      border: `1px solid ${focused === name ? "#C8963E" : "rgba(200,150,62,0.18)"}`,
      borderRadius: "3px", color: "#F8F4EE",
      fontFamily: "'Raleway', sans-serif", fontSize: "14px",
      outline: "none",
      transition: "all 0.25s",
      boxShadow: focused === name ? "0 0 0 3px rgba(200,150,62,0.1)" : "none",
    }),
    inputIcon: {
      position: "absolute", right: "14px", top: "50%",
      transform: "translateY(-50%)",
      color: "rgba(200,150,62,0.4)", fontSize: "14px",
      userSelect: "none",
    },
    eyeBtn: {
      position: "absolute", right: "12px", top: "50%",
      transform: "translateY(-50%)",
      background: "none", border: "none", cursor: "pointer",
      color: "rgba(200,150,62,0.5)", fontSize: "14px", padding: "4px",
    },
    forgotRow: {
      textAlign: "right", marginTop: "6px",
      fontSize: "11px", color: "rgba(168,152,128,0.5)",
      cursor: "pointer", transition: "color 0.2s",
    },
    submitBtn: {
      width: "100%", padding: "15px",
      background: status === "success"
        ? "linear-gradient(135deg, #1a6b1a, #0f4a0f)"
        : "linear-gradient(135deg, #B72B2B, #8B1A1A)",
      color: "#F8F4EE", border: "none",
      fontFamily: "'Cinzel', serif",
      fontSize: "13px", fontWeight: "600", letterSpacing: "0.18em",
      textTransform: "uppercase", borderRadius: "3px", cursor: "pointer",
      boxShadow: status === "success"
        ? "0 4px 20px rgba(34,120,34,0.4)"
        : "0 4px 20px rgba(183,43,43,0.4)",
      transition: "all 0.3s",
      marginTop: "8px",
      position: "relative", overflow: "hidden",
    },
    spinner: {
      width: "18px", height: "18px",
      border: "2px solid rgba(255,255,255,0.3)",
      borderTop: "2px solid white",
      borderRadius: "50%",
      animation: "spin 0.7s linear infinite",
      margin: "0 auto",
    },
    alertBox: (type) => ({
      padding: "11px 16px",
      borderRadius: "3px",
      fontSize: "12px", lineHeight: "1.5",
      marginBottom: "20px",
      background: type === "error" ? "rgba(183,43,43,0.15)" : "rgba(34,120,34,0.15)",
      border: `1px solid ${type === "error" ? "rgba(183,43,43,0.4)" : "rgba(34,140,34,0.4)"}`,
      color: type === "error" ? "#ff8888" : "#88dd88",
    }),
    divRow: {
      display: "flex", alignItems: "center", gap: "12px",
      margin: "20px 0 0",
    },
    divLine: { flex: 1, height: "1px", background: "rgba(200,150,62,0.1)" },
    divText: { fontSize: "10px", color: "rgba(168,152,128,0.4)", letterSpacing: "0.12em" },
    backLink: {
      display: "block", textAlign: "center", marginTop: "14px",
      fontSize: "12px", color: "rgba(168,152,128,0.5)",
      cursor: "pointer", transition: "color 0.2s",
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Raleway:wght@300;400;500;600&display=swap');
        @keyframes flagWave { 0%,100%{transform:rotate(-2deg);}50%{transform:rotate(2deg);} }
        @keyframes spin { to{transform:rotate(360deg);} }
        @keyframes shake { 0%,100%{transform:translateX(0);}20%,60%{transform:translateX(-6px);}40%,80%{transform:translateX(6px);} }
        * { box-sizing:border-box; margin:0; padding:0; }
        input::placeholder { color: rgba(168,152,128,0.35) !important; }
        .forgot:hover { color: #C8963E !important; }
        .back-link:hover { color: #C8963E !important; }
        .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(183,43,43,0.6) !important; }
        .form-card.shake { animation: shake 0.45s ease; }
      `}</style>

      <div style={s.root}>
        <canvas ref={canvasRef} style={s.canvas}/>

        <div style={s.card} className="form-card" id="formCard">
          {/* LEFT PANEL */}
          <div style={s.left}>
            <div style={s.leftGrid}/>
            <div style={s.leftGlow}/>

            <div style={s.flagWrap}><NepalFlag size={80}/></div>

            <div style={s.logoCircle}><CANLogo size={60}/></div>

            <div style={s.leftTitle}>Cricket Association<br/>of Nepal</div>
            <div style={s.leftSub}>Admin Portal</div>
            <div style={s.goldBar}/>
            <div style={s.leftDesc}>
              Authorized personnel only.<br/>
              Manage players, matches,<br/>
              news &amp; official records.
            </div>
            <div style={s.badges}>
              <span style={s.badge}>ICC</span>
              <span style={s.badge}>ACC</span>
              <span style={s.badge}>Est. 1946</span>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div style={s.right}>
            <div style={s.formTag}>Secure Access</div>
            <div style={s.formTitle}>Welcome back</div>
            <div style={s.formSub}>Sign in to manage CAN operations</div>

            {/* Alert */}
            {status === "error" && (
              <div style={s.alertBox("error")}>{errorMsg}</div>
            )}
            {status === "success" && (
              <div style={s.alertBox("success")}>Login successful! Redirecting to dashboard...</div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div style={s.fieldWrap}>
                <label style={s.label}>Email Address</label>
                <div style={s.inputWrap}>
                  <input
                    type="email"
                    placeholder="admin@cricket.np"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={s.input("email")}
                    autoComplete="off"
                    required
                  />
                  <span style={s.inputIcon}>✉</span>
                </div>
              </div>

              {/* Password */}
              <div style={s.fieldWrap}>
                <label style={s.label}>Password</label>
                <div style={s.inputWrap}>
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    onFocus={() => setFocused("pass")}
                    onBlur={() => setFocused(null)}
                    style={s.input("pass")}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={s.eyeBtn}
                    tabIndex={-1}
                  >
                    {showPass ? "🙈" : "👁"}
                  </button>
                </div>
                <div className="forgot" style={s.forgotRow}>Forgot password?</div>
              </div>

              <button
                type="submit"
                className="submit-btn"
                style={s.submitBtn}
                disabled={status === "loading" || status === "success"}
              >
                {status === "loading" ? (
                  <div style={s.spinner}/>
                ) : status === "success" ? (
                  "✓ Access Granted"
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div style={s.divRow}>
              <div style={s.divLine}/>
              <span style={s.divText}>CAN · 2026</span>
              <div style={s.divLine}/>
            </div>

            <span className="back-link" style={s.backLink}>
              ← Return to main website
            </span>
          </div>
        </div>
      </div>
    </>
  );
}