"use client";
import { supabase } from "../../lib/supabase";
import { useState } from "react";

const PARTICLES = [
  { w: 5, h: 5, top: "12%", left: "90%", color: "#60a5fa", dur: "8s", delay: "0s" },
  { w: 3, h: 3, top: "22%", left: "18%", color: "#a78bfa", dur: "10s", delay: "1.2s" },
  { w: 4, h: 4, top: "38%", left: "78%", color: "#34d399", dur: "7s", delay: "2s" },
  { w: 2, h: 2, top: "55%", left: "12%", color: "#f472b6", dur: "9s", delay: "0.8s" },
  { w: 6, h: 6, top: "28%", left: "48%", color: "#60a5fa", dur: "11s", delay: "3s" },
  { w: 3, h: 3, top: "72%", left: "70%", color: "#34d399", dur: "8s", delay: "1.5s" },
  { w: 4, h: 4, top: "8%", left: "32%", color: "#a78bfa", dur: "12s", delay: "4s" },
  { w: 2, h: 2, top: "65%", left: "8%", color: "#f472b6", dur: "7s", delay: "2.8s" },
  { w: 3, h: 3, top: "48%", left: "95%", color: "#60a5fa", dur: "9s", delay: "0.5s" },
  { w: 5, h: 5, top: "82%", left: "45%", color: "#34d399", dur: "10s", delay: "3.2s" },
  { w: 2, h: 2, top: "18%", left: "60%", color: "#f472b6", dur: "8s", delay: "1s" },
  { w: 4, h: 4, top: "92%", left: "20%", color: "#a78bfa", dur: "11s", delay: "2.3s" },
  { w: 3, h: 3, top: "42%", left: "38%", color: "#60a5fa", dur: "9s", delay: "1.8s" },
  { w: 5, h: 5, top: "60%", left: "88%", color: "#34d399", dur: "13s", delay: "3.5s" },
  { w: 2, h: 2, top: "30%", left: "5%", color: "#f472b6", dur: "8s", delay: "2s" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: "#fff",
    glow: "rgba(255,255,255,0.15)",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/phya-pheung-43911a3b7/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.2)",
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.2)",
  },
  {
    label: "Email",
    href: "mailto:hello@phya.dev",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    color: "#34d399",
    glow: "rgba(52,211,153,0.2)",
  },
];

const INFO_ITEMS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: "Email",
    value: "hello@phya.dev",
    href: "mailto:hello@phya.dev",
    color: "#34d399",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Location",
    value: "Phnom Penh, Cambodia",
    href: null,
    color: "#a78bfa",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    label: "Availability",
    value: "Open to opportunities",
    href: null,
    color: "#60a5fa",
  },
];

export default function ContactFooter() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    const { error } = await supabase.from("contacts").insert([
      { name: form.name, email: form.email, subject: form.subject, message: form.message },
    ]);
    if (error) {
      console.error("Supabase insert error:", error);
      setErrorMsg(error.message || "Something went wrong. Please try again.");
      setStatus("idle");
      return;
    }
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f0c29, #1a1040, #0f2027, #0d1b2a, #0f0c29)",
        backgroundSize: "400% 400%",
        animation: "aurora 12s ease infinite",
      }}
    >
      {/* ── Top wave separator ── */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none" style={{ height: 120 }} aria-hidden="true">
        <svg className="absolute top-0 w-full h-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path fill="rgba(5,150,105,0.25)">
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="
                M0,40 C240,80 480,20 720,50 C960,80 1200,30 1440,55 L1440,0 L0,0 Z;
                M0,55 C200,25 440,70 720,40 C1000,10 1240,65 1440,40 L1440,0 L0,0 Z;
                M0,40 C240,80 480,20 720,50 C960,80 1200,30 1440,55 L1440,0 L0,0 Z
              "
            />
          </path>
        </svg>
        <svg className="absolute top-0 w-full h-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path fill="rgba(37,99,235,0.2)">
            <animate
              attributeName="d"
              dur="14s"
              repeatCount="indefinite"
              values="
                M0,60 C300,20 600,80 900,50 C1150,25 1320,65 1440,45 L1440,0 L0,0 Z;
                M0,45 C280,75 560,30 840,55 C1100,80 1300,35 1440,55 L1440,0 L0,0 Z;
                M0,60 C300,20 600,80 900,50 C1150,25 1320,65 1440,45 L1440,0 L0,0 Z
              "
            />
          </path>
        </svg>
      </div>

      {/* ── Particle Field ── */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="particle rounded-full"
          style={{
            position: "absolute",
            width: p.w,
            height: p.h,
            top: p.top,
            left: p.left,
            background: p.color,
            boxShadow: `0 0 ${p.w * 3}px ${p.color}`,
            "--duration": p.dur,
            "--delay": p.delay,
          } as React.CSSProperties}
        />
      ))}

      {/* ── Glowing Orbs ── */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500, height: 500,
          top: "-10%", left: "-10%",
          background: "radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 70%)",
          animation: "floatA 8s ease-in-out infinite, pulseOrb 4s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400, height: 400,
          top: "20%", right: "-5%",
          background: "radial-gradient(circle, rgba(96,165,250,0.25) 0%, transparent 70%)",
          animation: "floatB 11s ease-in-out infinite 2s, pulseOrb 4s ease-in-out infinite 2s",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 350, height: 350,
          bottom: "15%", left: "35%",
          background: "radial-gradient(circle, rgba(52,211,153,0.2) 0%, transparent 70%)",
          animation: "floatC 9s ease-in-out infinite 5s, pulseOrb 4s ease-in-out infinite 1s",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 300, height: 300,
          bottom: "30%", right: "25%",
          background: "radial-gradient(circle, rgba(244,114,182,0.2) 0%, transparent 70%)",
          animation: "floatA 10s ease-in-out infinite 3s, pulseOrb 4s ease-in-out infinite 3s",
          filter: "blur(35px)",
        }}
      />

      {/* ── Glow orbs ── */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400, height: 400,
          top: "10%", left: "-8%",
          background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "floatA 10s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 350, height: 350,
          bottom: "15%", right: "-5%",
          background: "radial-gradient(circle, rgba(5,150,105,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "floatB 13s ease-in-out infinite 3s",
        }}
      />

      {/* ── Main Content ── */}
      <div className="relative z-10 w-[90%] mx-auto pt-36 pb-12">

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-10 mb-2">

          {/* ── LEFT: Contact Info + Socials ── */}
          <div className="flex flex-col gap-8">
            {/* Info items */}
            <div className="flex flex-col gap-4">
              {INFO_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 transition-all duration-300 hover:border-white/15 group"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `rgba(${item.color === "#34d399" ? "52,211,153" : item.color === "#a78bfa" ? "167,139,250" : "96,165,250"},0.15)`,
                      color: item.color,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-white font-medium hover:text-emerald-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-4">Find me on</p>
              <div className="flex gap-3 flex-wrap">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/25 group"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <span style={{ color: s.color }} className="transition-colors duration-300">{s.icon}</span>
                    <span className="text-sm font-medium">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Contact Form ── */}
          <div
            className="rounded-3xl border border-white/10 p-8"
            style={{
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 0 60px rgba(124,58,237,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 gap-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                  style={{ background: "rgba(52,211,153,0.15)", border: "1.5px solid rgba(52,211,153,0.4)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="text-white text-xl font-bold">Message Sent!</h3>
                <p className="text-white/50">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 px-6 py-2.5 rounded-full text-sm font-semibold text-white border border-white/20 hover:bg-white/10 transition-all"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-white text-xl font-bold mb-1">Send a Message</h3>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/50 text-xs font-semibold uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm outline-none transition-all duration-200 focus:ring-1"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(167,139,250,0.6)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/50 text-xs font-semibold uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(96,165,250,0.6)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/50 text-xs font-semibold uppercase tracking-wider">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Subject of your message"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(244,114,182,0.6)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/50 text-xs font-semibold uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm outline-none resize-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(52,211,153,0.6)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>

                {/* Error message */}
                {errorMsg && (
                  <div
                    className="px-4 py-3 rounded-xl text-sm font-medium border"
                    style={{
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.4)",
                      color: "#fca5a5",
                    }}
                  >
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3.5 rounded-xl font-bold text-white text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #2563eb, #059669)",
                    backgroundSize: "200% auto",
                    boxShadow: "0 4px 25px rgba(124,58,237,0.35)",
                    animation: "shimmer 3s linear infinite",
                  }}
                >
                  {status === "sending" ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 2 11 13M22 2 15 22l-4-9-9-4 20-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-white/30">
            © {new Date().getFullYear()}{" "}
            <span className="gradient-text-animated font-semibold">Phya</span>
            . All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Built with{" "}
            <span className="text-violet-400">Next.js</span> &{" "}
            <span className="text-blue-400">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
