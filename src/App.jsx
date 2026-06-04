import { useState, useEffect, useRef } from "react";

const SERVICES = [
  {
    id: 1,
    icon: "🏗️",
    title: "Négoce & Intermédiation",
    desc: "Mise en relation stratégique entre acheteurs et fournisseurs gabonais. Négociation, courtage, et optimisation des flux commerciaux.",
    price: "150 000 FCFA/mois",
    color: "#D4AF37",
    sectors: ["Mines", "Pétrole", "Forêt", "BTP"],
  },
  {
    id: 2,
    icon: "🚛",
    title: "Transport & Logistique",
    desc: "Connexion entre transporteurs (camions, semi-remorques, SUV, fret) et industries minières, pétrolières, forestières.",
    price: "75 000 FCFA/mois",
    color: "#C0A020",
    sectors: ["Mines", "BTP", "Fret", "Oil & Gas"],
  },
  {
    id: 3,
    icon: "🛒",
    title: "Dropshipping Gabon-Chine",
    desc: "Importation directe de produits chinois vers le marché gabonais. Gestion complète des commandes et livraisons.",
    price: "200 000 FCFA/mois",
    color: "#B8960C",
    sectors: ["Retail", "Distribution", "E-commerce"],
  },
  {
    id: 4,
    icon: "🤖",
    title: "Agent AI WhatsApp",
    desc: "Chatbot IA sur WhatsApp Business pour automatiser vos ventes, devis, et support client 24h/24.",
    price: "100 000 FCFA/mois",
    color: "#25D366",
    sectors: ["Toutes industries"],
  },
  {
    id: 5,
    icon: "📊",
    title: "Marketing Digital AI",
    desc: "Campagnes publicitaires automatisées, emailing Pro, gestion réseaux sociaux et analytics en temps réel.",
    price: "120 000 FCFA/mois",
    color: "#4267B2",
    sectors: ["PME", "Grandes Entreprises"],
  },
  {
    id: 6,
    icon: "💰",
    title: "Paiement & Facturation Auto",
    desc: "Intégration Airtel Money, facturation automatique, suivi des encaissements et reporting financier.",
    price: "50 000 FCFA/mois",
    color: "#FF6B00",
    sectors: ["Toutes industries"],
  },
];

const PARTNERS = ["TOTAL ENERGIES", "SETRAG", "COMILOG", "OLAM GABON", "BGFIBank", "CFAO GABON", "SEEG", "GSEZ"];

function Particle({ style }) {
  return <div className="particle" style={style} />;
}

function ServiceCard3D({ service, index }) {
  const [hovered, setHovered] = useState(false);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setRotY(((e.clientX - cx) / rect.width) * 18);
    setRotX(-((e.clientY - cy) / rect.height) * 18);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRotX(0); setRotY(0); }}
      onMouseMove={handleMouseMove}
      style={{
        background: hovered
          ? "linear-gradient(135deg, #1a1208 0%, #2a1f05 50%, #1a1208 100%)"
          : "linear-gradient(135deg, #0d0b06 0%, #1a1208 100%)",
        border: `1px solid ${hovered ? service.color : "#2a2010"}`,
        borderRadius: "16px",
        padding: "32px 24px",
        cursor: "pointer",
        transform: hovered
          ? `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px) scale(1.02)`
          : "perspective(600px) rotateX(0) rotateY(0) translateY(0) scale(1)",
        transition: hovered ? "border 0.2s, background 0.2s" : "all 0.5s cubic-bezier(0.23,1,0.32,1)",
        boxShadow: hovered ? `0 20px 60px ${service.color}33, 0 0 0 1px ${service.color}22` : "0 4px 20px #00000044",
        animationDelay: `${index * 0.12}s`,
        animation: "fadeInUp 0.6s ease forwards",
        opacity: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow orb */}
      <div style={{
        position: "absolute", top: "-40px", right: "-40px",
        width: "120px", height: "120px",
        background: `radial-gradient(circle, ${service.color}22 0%, transparent 70%)`,
        borderRadius: "50%",
        transition: "opacity 0.3s",
        opacity: hovered ? 1 : 0,
      }} />
      <div style={{ fontSize: "3rem", marginBottom: "16px", filter: hovered ? `drop-shadow(0 0 12px ${service.color})` : "none", transition: "filter 0.3s" }}>
        {service.icon}
      </div>
      <h3 style={{ color: service.color, fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 700, marginBottom: "12px", letterSpacing: "0.5px" }}>
        {service.title}
      </h3>
      <p style={{ color: "#a09060", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "16px" }}>{service.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
        {service.sectors.map(s => (
          <span key={s} style={{ background: `${service.color}15`, border: `1px solid ${service.color}44`, color: service.color, borderRadius: "20px", padding: "3px 10px", fontSize: "0.72rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1px" }}>{s}</span>
        ))}
      </div>
      <div style={{ borderTop: "1px solid #2a2010", paddingTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#D4AF37", fontFamily: "'Bebas Neue', cursive", fontSize: "1rem", letterSpacing: "1px" }}>{service.price}</span>
        <button style={{
          background: hovered ? service.color : "transparent",
          border: `1px solid ${service.color}`,
          color: hovered ? "#000" : service.color,
          borderRadius: "8px", padding: "8px 18px",
          fontSize: "0.78rem", fontFamily: "'Bebas Neue', cursive",
          letterSpacing: "2px", cursor: "pointer",
          transition: "all 0.3s",
        }}>SOUSCRIRE</button>
      </div>
    </div>
  );
}

function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Bonjour ! Je suis l'Agent AI de NOAH. Comment puis-je vous aider aujourd'hui ? 🌟" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        body: JSON.stringify({
          messages: [...messages.map(m => ({ role: m.role, content: m.text })), { role: "user", content: userMsg }]
        })
      });
      const data = await res.json();
      const reply = data.text || "Je traite votre demande. Contactez-nous au +241 77 074 680 pour un suivi immédiat.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "Connexion en cours... Appelez-nous directement : +241 77 074 680 ou WhatsApp : wa.me/24177211897" }]);
    }
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed", bottom: "24px", right: "24px", zIndex: 9999,
          width: "64px", height: "64px", borderRadius: "50%",
          background: "linear-gradient(135deg, #D4AF37, #8B6914)",
          border: "none", cursor: "pointer", fontSize: "1.6rem",
          boxShadow: "0 8px 30px #D4AF3766, 0 0 0 4px #D4AF3722",
          animation: "pulse 2s infinite",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
        title="Chat avec Agent AI NOAH"
      >🤖</button>

      {open && (
        <div style={{
          position: "fixed", bottom: "100px", right: "24px", zIndex: 9999,
          width: "360px", maxHeight: "520px",
          background: "linear-gradient(180deg, #0d0b06 0%, #1a1208 100%)",
          border: "1px solid #D4AF3744", borderRadius: "20px",
          boxShadow: "0 20px 60px #00000088, 0 0 0 1px #D4AF3722",
          display: "flex", flexDirection: "column", overflow: "hidden",
          animation: "slideUp 0.3s ease",
        }}>
          <div style={{ background: "linear-gradient(90deg, #D4AF37, #8B6914)", padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem" }}>🤖</div>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1rem", letterSpacing: "2px", color: "#000" }}>AGENT AI NOAH</div>
              <div style={{ fontSize: "0.72rem", color: "#00000088" }}>● En ligne · Répond en temps réel</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", fontSize: "1.2rem", cursor: "pointer", color: "#000" }}>✕</button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%", padding: "10px 14px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: m.role === "user" ? "linear-gradient(135deg, #D4AF37, #8B6914)" : "#1e1a0e",
                  color: m.role === "user" ? "#000" : "#c8a84e",
                  fontSize: "0.84rem", lineHeight: 1.6,
                  border: m.role === "assistant" ? "1px solid #2a2010" : "none",
                }}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", gap: "6px", padding: "10px 14px" }}>
                {[0,1,2].map(i => <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#D4AF37", animation: `bounce 1s ${i*0.2}s infinite` }} />)}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div style={{ padding: "12px 16px", borderTop: "1px solid #2a2010", display: "flex", gap: "8px" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Votre question..."
              style={{
                flex: 1, background: "#1a1208", border: "1px solid #2a2010", borderRadius: "10px",
                padding: "10px 14px", color: "#D4AF37", fontSize: "0.84rem",
                outline: "none", fontFamily: "inherit",
              }}
            />
            <button onClick={send} disabled={loading} style={{
              background: "linear-gradient(135deg, #D4AF37, #8B6914)", border: "none",
              borderRadius: "10px", padding: "10px 16px", cursor: "pointer", fontSize: "1rem",
            }}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!form.name || !form.phone) return;
    setLoading(true);
    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      if (response.ok) {
        setSent(true);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
    setLoading(false);
  };

  if (sent) return (
    <div style={{ textAlign: "center", padding: "48px 24px" }}>
      <div style={{ fontSize: "4rem", marginBottom: "16px" }}>✅</div>
      <h3 style={{ color: "#D4AF37", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem" }}>Demande Enregistrée !</h3>
      <p style={{ color: "#a09060", marginTop: "12px" }}>Notre équipe vous contacte sous 24h via WhatsApp ou email.</p>
      <a href="https://wa.me/24177211897" target="_blank" rel="noreferrer"
        style={{ display: "inline-block", marginTop: "20px", background: "#25D366", color: "#fff", padding: "14px 32px", borderRadius: "12px", textDecoration: "none", fontFamily: "'Bebas Neue', cursive", letterSpacing: "2px" }}>
        📱 WHATSAPP DIRECT
      </a>
    </div>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
      {[
        { key: "name", label: "Nom complet *", placeholder: "Jean MOUSSAVOU" },
        { key: "company", label: "Entreprise", placeholder: "Nom de votre société" },
        { key: "phone", label: "Téléphone *", placeholder: "+241 XX XXX XXX" },
        { key: "email", label: "Email", placeholder: "contact@entreprise.ga" },
      ].map(f => (
        <div key={f.key}>
          <label style={{ color: "#D4AF3788", fontSize: "0.75rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1.5px", display: "block", marginBottom: "6px" }}>{f.label}</label>
          <input
            value={form[f.key]}
            onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
            placeholder={f.placeholder}
            style={{ width: "100%", background: "#0d0b06", border: "1px solid #2a2010", borderRadius: "10px", padding: "12px 14px", color: "#D4AF37", fontSize: "0.88rem", boxSizing: "border-box", outline: "none" }}
          />
        </div>
      ))}
      <div style={{ gridColumn: "1/-1" }}>
        <label style={{ color: "#D4AF3788", fontSize: "0.75rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1.5px", display: "block", marginBottom: "6px" }}>SERVICE SOUHAITÉ</label>
        <select value={form.service} onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
          style={{ width: "100%", background: "#0d0b06", border: "1px solid #2a2010", borderRadius: "10px", padding: "12px 14px", color: "#D4AF37", fontSize: "0.88rem", outline: "none" }}>
          <option value="">-- Sélectionnez un service --</option>
          {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title} — {s.price}</option>)}
        </select>
      </div>
      <div style={{ gridColumn: "1/-1" }}>
        <label style={{ color: "#D4AF3788", fontSize: "0.75rem", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1.5px", display: "block", marginBottom: "6px" }}>MESSAGE</label>
        <textarea
          value={form.message}
          onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          rows={4}
          placeholder="Décrivez votre besoin ou projet..."
          style={{ width: "100%", background: "#0d0b06", border: "1px solid #2a2010", borderRadius: "10px", padding: "12px 14px", color: "#D4AF37", fontSize: "0.88rem", resize: "vertical", outline: "none", boxSizing: "border-box" }}
        />
      </div>
      <div style={{ gridColumn: "1/-1", display: "flex", gap: "12px" }}>
        <button onClick={submit} disabled={loading} style={{
          flex: 1, background: "linear-gradient(135deg, #D4AF37 0%, #8B6914 100%)",
          border: "none", borderRadius: "12px", padding: "16px", cursor: "pointer",
          fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", letterSpacing: "3px", color: "#000",
          boxShadow: "0 8px 30px #D4AF3744",
        }}>
          {loading ? "ENVOI EN COURS..." : "📤 ENVOYER MA DEMANDE"}
        </button>
        <a href="https://wa.me/24177211897?text=Bonjour%20NOAH%2C%20je%20souhaite%20un%20devis" target="_blank" rel="noreferrer"
          style={{ background: "#25D366", borderRadius: "12px", padding: "16px 20px", display: "flex", alignItems: "center", textDecoration: "none", fontSize: "1.4rem" }}>
          💬
        </a>
      </div>
    </div>
  );
}

export default function AgenceNoahSite() {
  const [activeSection, setActiveSection] = useState("accueil");
  const [scrolled, setScrolled] = useState(false);
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      animationDelay: `${Math.random() * 4}s`,
      animationDuration: `${Math.random() * 3 + 2}s`,
    }))
  );
  const [counter, setCounter] = useState({ clients: 0, rev: 0, transport: 0, ai: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = { clients: 150, rev: 850, transport: 9, ai: 24 };
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounter({
        clients: Math.min(Math.floor((step / 60) * targets.clients), targets.clients),
        rev: Math.min(Math.floor((step / 60) * targets.rev), targets.rev),
        transport: Math.min(Math.floor((step / 60) * targets.transport), targets.transport),
        ai: Math.min(Math.floor((step / 60) * targets.ai), targets.ai),
      });
      if (step >= 60) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const navItems = ["accueil", "services", "transport", "partenaires", "contact"];

  return (
    <div style={{ background: "#080604", color: "#e8d5a3", minHeight: "100vh", fontFamily: "'Outfit', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:wght@400;600;700&family=Outfit:wght@300;400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        :root { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d0b06; }
        ::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 3px; }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { box-shadow: 0 8px 30px #D4AF3766, 0 0 0 4px #D4AF3722; } 50% { box-shadow: 0 8px 40px #D4AF3799, 0 0 0 8px #D4AF3711; } }
        @keyframes bounce { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-6px); } }
        @keyframes float { 0%,100% { transform:translateY(0px) rotate(0deg); } 50% { transform:translateY(-12px) rotate(3deg); } }
        @keyframes shimmer { 0% { opacity:0.3; } 50% { opacity:1; } 100% { opacity:0.3; } }
        @keyframes spin3d { from { transform: perspective(400px) rotateY(0deg); } to { transform: perspective(400px) rotateY(360deg); } }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .particle { position:absolute; background:#D4AF37; border-radius:50%; animation:shimmer var(--dur) var(--delay) infinite; pointer-events:none; }
        .nav-link { cursor:pointer; padding:8px 16px; border-radius:8px; transition:all 0.3s; font-family:'Bebas Neue',cursive; letter-spacing:2px; font-size:0.95rem; color:#a09060; }
        .nav-link:hover, .nav-link.active { color:#D4AF37; background:#D4AF3715; }
        .section-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2rem,4vw,3.2rem); font-weight:700; color:#D4AF37; margin-bottom:8px; }
        .gold-line { width:80px; height:3px; background:linear-gradient(90deg,#D4AF37,transparent); margin:12px 0 32px; }
        input:focus, textarea:focus, select:focus { border-color:#D4AF3766 !important; }
        @media (max-width:768px) {
          .services-grid { grid-template-columns:1fr !important; }
          .stats-grid { grid-template-columns:1fr 1fr !important; }
          .nav-desktop { display:none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 1000,
        background: scrolled ? "rgba(8,6,4,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid #2a2010" : "none",
        transition: "all 0.4s",
        padding: "0 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "72px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "linear-gradient(135deg,#D4AF37,#8B6914)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',cursive", fontSize: "1.4rem", color: "#000", boxShadow: "0 4px 16px #D4AF3766" }}>N</div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue',cursive", letterSpacing: "3px", fontSize: "1.1rem", color: "#D4AF37" }}>PLATEFORME NOAH</div>
            <div style={{ fontSize: "0.65rem", color: "#a09060", letterSpacing: "1px" }}>AGENCE DIGITALE · LIBREVILLE · GABON</div>
          </div>
        </div>
        <div className="nav-desktop" style={{ display: "flex", gap: "4px" }}>
          {navItems.map(item => (
            <a key={item} href={`#${item}`} className={`nav-link ${activeSection === item ? "active" : ""}`}
              onClick={() => setActiveSection(item)}
              style={{ textDecoration: "none" }}>
              {item.toUpperCase()}
            </a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <a href="https://wa.me/24177211897" target="_blank" rel="noreferrer"
            style={{ background: "#25D366", color: "#fff", borderRadius: "10px", padding: "10px 18px", textDecoration: "none", fontFamily: "'Bebas Neue',cursive", letterSpacing: "1px", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}>
            💬 WHATSAPP
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="accueil" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", padding: "120px 5% 80px", textAlign: "center", overflow: "hidden" }}>
        {/* BG mesh */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 40%, #1a1208 0%, #080604 70%)" }} />
        <div style={{ position: "absolute", top: "20%", left: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, #D4AF3715 0%, transparent 70%)", borderRadius: "50%", filter: "blur(40px)" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: "300px", height: "300px", background: "radial-gradient(circle, #8B691415 0%, transparent 70%)", borderRadius: "50%", filter: "blur(40px)" }} />
        {particles.map((p, i) => (
          <Particle key={i} style={{ ...p, position: "absolute", "--dur": p.animationDuration, "--delay": p.animationDelay }} />
        ))}

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#D4AF3715", border: "1px solid #D4AF3744", borderRadius: "30px", padding: "6px 20px", marginBottom: "32px", animation: "fadeInUp 0.6s ease forwards" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", animation: "pulse 2s infinite", display: "inline-block" }} />
            <span style={{ fontFamily: "'Bebas Neue',cursive", letterSpacing: "2px", fontSize: "0.85rem", color: "#D4AF37" }}>AGENT AI ACTIVÉ — LIBREVILLE, GABON</span>
          </div>

          <h1 style={{
            fontFamily: "'Cormorant Garamond',serif", fontWeight: 700,
            fontSize: "clamp(3rem,7vw,6rem)", lineHeight: 1.05, marginBottom: "24px",
            animation: "fadeInUp 0.7s 0.1s ease forwards", opacity: 0,
          }}>
            <span style={{ color: "#D4AF37" }}>PlateForme</span><br />
            <span style={{ color: "#e8d5a3" }}>Agence NOAH</span>
          </h1>

          <p style={{ fontSize: "clamp(1rem,2vw,1.25rem)", color: "#a09060", maxWidth: "680px", margin: "0 auto 40px", lineHeight: 1.8, animation: "fadeInUp 0.7s 0.2s ease forwards", opacity: 0 }}>
            Automatisation commerciale AI · Négoce & Intermédiation · Transport Industriel<br />
            <strong style={{ color: "#D4AF37" }}>La force digitale du secteur privé gabonais</strong>
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", animation: "fadeInUp 0.7s 0.3s ease forwards", opacity: 0 }}>
            <a href="#services" style={{ background: "linear-gradient(135deg,#D4AF37,#8B6914)", color: "#000", padding: "16px 36px", borderRadius: "12px", textDecoration: "none", fontFamily: "'Bebas Neue',cursive", letterSpacing: "3px", fontSize: "1.1rem", boxShadow: "0 8px 30px #D4AF3744" }}>
              🚀 DÉCOUVRIR NOS SERVICES
            </a>
            <a href="#contact" style={{ background: "transparent", color: "#D4AF37", padding: "16px 36px", borderRadius: "12px", textDecoration: "none", fontFamily: "'Bebas Neue',cursive", letterSpacing: "3px", fontSize: "1.1rem", border: "1px solid #D4AF3766" }}>
              📞 NOUS CONTACTER
            </a>
          </div>

          {/* Stats */}
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px", marginTop: "72px", maxWidth: "800px", margin: "72px auto 0", animation: "fadeInUp 0.7s 0.4s ease forwards", opacity: 0 }}>
            {[
              { val: counter.clients, suffix: "+", label: "Clients Servis" },
              { val: counter.rev, suffix: "M FCFA", label: "Revenus Générés" },
              { val: counter.transport, suffix: " Provinces", label: "Couverture Transport" },
              { val: counter.ai, suffix: "H/24", label: "Agent AI Actif" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#0d0b0688", border: "1px solid #2a2010", borderRadius: "16px", padding: "24px 16px", backdropFilter: "blur(10px)" }}>
                <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "2.2rem", color: "#D4AF37", letterSpacing: "2px" }}>{s.val}{s.suffix}</div>
                <div style={{ fontSize: "0.75rem", color: "#a09060", marginTop: "4px", letterSpacing: "0.5px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE PARTENAIRES */}
      <div style={{ background: "#0d0b06", borderTop: "1px solid #2a2010", borderBottom: "1px solid #2a2010", padding: "16px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", width: "max-content" }}>
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <span key={i} style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "0.95rem", letterSpacing: "3px", color: "#D4AF3766", margin: "0 32px", whiteSpace: "nowrap" }}>✦ {p}</span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 5%", maxWidth: "1300px", margin: "0 auto" }}>
        <div style={{ marginBottom: "16px" }}>
          <span style={{ fontFamily: "'Bebas Neue',cursive", letterSpacing: "3px", fontSize: "0.85rem", color: "#D4AF3788", background: "#D4AF3715", padding: "4px 16px", borderRadius: "20px" }}>NOS OFFRES</span>
        </div>
        <h2 className="section-title">Services & Automatisation AI</h2>
        <div className="gold-line" />
        <p style={{ color: "#a09060", maxWidth: "600px", marginBottom: "48px", lineHeight: 1.8 }}>
          Des solutions intégrées pour accélérer votre croissance. De l'intermédiation commerciale à l'automatisation totale avec IA.
        </p>
        <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
          {SERVICES.map((s, i) => <ServiceCard3D key={s.id} service={s} index={i} />)}
        </div>
      </section>

      {/* TRANSPORT 3D SHOWCASE */}
      <section id="transport" style={{ padding: "100px 5%", background: "linear-gradient(180deg,#080604 0%,#0d0a04 50%,#080604 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={{ fontFamily: "'Bebas Neue',cursive", letterSpacing: "3px", fontSize: "0.85rem", color: "#D4AF3788", background: "#D4AF3715", padding: "4px 16px", borderRadius: "20px" }}>RÉSEAU NATIONAL</span>
            <h2 className="section-title" style={{ marginTop: "16px" }}>Transport & Logistique Industrielle</h2>
            <div className="gold-line" style={{ margin: "12px auto 0" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center" }}>
            <div>
              {[
                { icon: "🚛", label: "Semi-Remorques", count: "50+", desc: "Capacité lourde pour mines et BTP" },
                { icon: "🚐", label: "SUV & Pick-up", count: "120+", desc: "Zones pétrolières et forestières" },
                { icon: "🚢", label: "Fret Maritime", count: "Port OWE", desc: "Import/Export Libreville" },
                { icon: "✈️", label: "Fret Aérien", count: "LVIA", desc: "Expéditions urgentes" },
              ].map((v, i) => (
                <div key={i} style={{
                  display: "flex", gap: "20px", alignItems: "center",
                  padding: "20px", borderRadius: "14px", marginBottom: "16px",
                  background: "#0d0b0666", border: "1px solid #2a2010",
                  transition: "all 0.3s", cursor: "default",
                  animation: `fadeInUp 0.6s ${i * 0.1}s ease forwards`, opacity: 0,
                }}>
                  <div style={{ fontSize: "2.4rem", animation: `float ${2 + i * 0.5}s infinite`, display: "inline-block" }}>{v.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "1.1rem", letterSpacing: "2px", color: "#D4AF37" }}>{v.label}</div>
                    <div style={{ color: "#a09060", fontSize: "0.84rem" }}>{v.desc}</div>
                  </div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", fontWeight: 700, color: "#D4AF37" }}>{v.count}</div>
                </div>
              ))}
            </div>

            <div style={{ position: "relative" }}>
              {/* 3D Gabon map visual */}
              <div style={{ background: "linear-gradient(135deg,#1a1208,#2a1f05)", border: "1px solid #D4AF3733", borderRadius: "24px", padding: "32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 60% 40%, #D4AF3715, transparent 70%)" }} />
                <div style={{ fontSize: "5rem", animation: "float 3s infinite", position: "relative" }}>🗺️</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", color: "#D4AF37", margin: "16px 0 8px" }}>9 Provinces du Gabon</h3>
                <p style={{ color: "#a09060", marginBottom: "24px" }}>Couverture totale du territoire national</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
                  {["Estuaire", "Ogooué-Maritime", "Haut-Ogooué", "Moyen-Ogooué", "Ogooué-Ivindo", "Nyanga", "Ngounié", "Woleu-Ntem", "Ogooué-Lolo"].map(p => (
                    <div key={p} style={{ background: "#D4AF3715", border: "1px solid #D4AF3733", borderRadius: "8px", padding: "6px 4px", fontSize: "0.7rem", color: "#D4AF37", fontFamily: "'Bebas Neue',cursive", letterSpacing: "0.5px" }}>{p}</div>
                  ))}
                </div>
                <div style={{ marginTop: "24px", padding: "16px", background: "#D4AF3715", borderRadius: "12px", border: "1px solid #D4AF3744" }}>
                  <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "0.85rem", letterSpacing: "2px", color: "#D4AF3788", marginBottom: "4px" }}>COMMISSION TRANSPORT</div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", color: "#D4AF37", fontWeight: 700 }}>8%</div>
                  <div style={{ fontSize: "0.75rem", color: "#a09060" }}>par transaction réalisée</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTENAIRES */}
      <section id="partenaires" style={{ padding: "100px 5%", maxWidth: "1300px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 className="section-title">Entreprises Partenaires</h2>
          <div className="gold-line" style={{ margin: "12px auto 0" }} />
          <p style={{ color: "#a09060", marginTop: "16px" }}>Nos clients et partenaires stratégiques au Gabon</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
          {PARTNERS.map((p, i) => (
            <div key={i} style={{
              background: "#0d0b06", border: "1px solid #2a2010", borderRadius: "14px",
              padding: "24px 16px", textAlign: "center", cursor: "pointer",
              transition: "all 0.3s",
              animation: `fadeInUp 0.5s ${i * 0.08}s ease forwards`, opacity: 0,
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#D4AF37"; e.currentTarget.style.background = "#1a1208"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2010"; e.currentTarget.style.background = "#0d0b06"; }}>
              <div style={{ fontFamily: "'Bebas Neue',cursive", letterSpacing: "2px", fontSize: "0.9rem", color: "#D4AF37" }}>{p}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 5%", background: "#0a0804" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "60px", alignItems: "start" }}>
          <div>
            <span style={{ fontFamily: "'Bebas Neue',cursive", letterSpacing: "3px", fontSize: "0.85rem", color: "#D4AF3788", background: "#D4AF3715", padding: "4px 16px", borderRadius: "20px" }}>NOUS CONTACTER</span>
            <h2 className="section-title" style={{ marginTop: "16px" }}>Démarrons<br />Ensemble</h2>
            <div className="gold-line" />
            <p style={{ color: "#a09060", lineHeight: 1.8, marginBottom: "32px" }}>
              Notre équipe et Agent AI sont disponibles 24h/24 pour analyser votre besoin et vous proposer une offre sur mesure.
            </p>
            {[
              { icon: "📞", label: "Téléphone", val: "+241 77 074 680", href: "tel:+24177074680" },
              { icon: "📱", label: "WhatsApp Business", val: "+241 77 211 897", href: "https://wa.me/24177211897" },
              { icon: "📧", label: "Email Pro", val: "agencenoah@gmail.com", href: "mailto:agencenoah@gmail.com" },
              { icon: "📍", label: "Adresse", val: "Ave. Colonel Parant, Libreville", href: "#" },
              { icon: "🏦", label: "Compte Bancaire", val: "371200A0101595901", href: "#" },
            ].map((c, i) => (
              <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                style={{ display: "flex", gap: "14px", marginBottom: "16px", alignItems: "center", textDecoration: "none", padding: "14px 16px", borderRadius: "12px", background: "#0d0b0666", border: "1px solid #1a1208", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#D4AF3744"; e.currentTarget.style.background = "#1a1208"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#1a1208"; e.currentTarget.style.background = "#0d0b0666"; }}>
                <span style={{ fontSize: "1.4rem" }}>{c.icon}</span>
                <div>
                  <div style={{ fontSize: "0.72rem", color: "#D4AF3788", fontFamily: "'Bebas Neue',cursive", letterSpacing: "1.5px" }}>{c.label}</div>
                  <div style={{ color: "#e8d5a3", fontSize: "0.9rem" }}>{c.val}</div>
                </div>
              </a>
            ))}
            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
              {[
                { icon: "in", href: "https://lnkd.in/esQNx9f4", label: "LinkedIn" },
                { icon: "f", href: "https://www.facebook.com/share/1FXYXhY2xi/", label: "Facebook" },
                { icon: "💬", href: "https://wa.me/24177211897", label: "WhatsApp" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer"
                  style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#1a1208", border: "1px solid #2a2010", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", color: "#D4AF37", fontFamily: "'Bebas Neue',cursive", fontSize: "1rem", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.color = "#000"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#1a1208"; e.currentTarget.style.color = "#D4AF37"; }}
                  title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div style={{ background: "#0d0b06", border: "1px solid #2a2010", borderRadius: "20px", padding: "40px" }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: "#D4AF37", marginBottom: "8px" }}>Demande de Devis Gratuit</h3>
            <p style={{ color: "#a09060", fontSize: "0.84rem", marginBottom: "28px" }}>Réponse sous 24h — Consultation offerte</p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#050402", borderTop: "1px solid #1a1208", padding: "40px 5%", textAlign: "center" }}>
        <div style={{ fontFamily: "'Bebas Neue',cursive", fontSize: "1.6rem", letterSpacing: "4px", color: "#D4AF37", marginBottom: "8px" }}>PLATEFORME AGENCE NOAH</div>
        <p style={{ color: "#a09060", fontSize: "0.8rem", marginBottom: "8px" }}>RCCM: GA-LBV-A10-02022 · NIF: 0200 6452 X · Avenue Colonel Parant, Libreville, Gabon</p>
        <p style={{ color: "#a0906066", fontSize: "0.75rem" }}>© 2026 PlateForme/Agence NOAH — Tous droits réservés · Fondateur : Paul NTOUTOUME NDONG</p>
      </footer>

      <AIChat />
    </div>
  );
}