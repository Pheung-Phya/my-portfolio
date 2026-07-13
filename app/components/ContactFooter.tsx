"use client";
import { contactService } from "../../services/contactService";
import { useState } from "react";

import { Particle, SocialLink, InfoItem } from "../../type/data";

export interface ContactFooterProps {
  particles: Particle[];
  socials: SocialLink[];
  infoItems: InfoItem[];
}

export default function ContactFooter({ particles: PARTICLES, socials: SOCIALS, infoItems: INFO_ITEMS }: ContactFooterProps) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    try {
      await contactService.submitContactForm(form);
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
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
                    dangerouslySetInnerHTML={{ __html: item.icon }}
                  />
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
                    <span style={{ color: s.color }} className="transition-colors duration-300" dangerouslySetInnerHTML={{ __html: s.icon }} />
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
