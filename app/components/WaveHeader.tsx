"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Particles config
const PARTICLES = [
  { w: 4, h: 4, top: "15%", left: "10%", color: "#a78bfa", dur: "7s", delay: "0s" },
  { w: 3, h: 3, top: "25%", left: "80%", color: "#60a5fa", dur: "9s", delay: "1s" },
  { w: 5, h: 5, top: "55%", left: "20%", color: "#34d399", dur: "6s", delay: "2s" },
  { w: 2, h: 2, top: "70%", left: "70%", color: "#f472b6", dur: "8s", delay: "0.5s" },
  { w: 4, h: 4, top: "40%", left: "50%", color: "#a78bfa", dur: "10s", delay: "3s" },
  { w: 3, h: 3, top: "80%", left: "30%", color: "#60a5fa", dur: "7s", delay: "1.5s" },
  { w: 5, h: 5, top: "10%", left: "60%", color: "#34d399", dur: "11s", delay: "4s" },
  { w: 2, h: 2, top: "60%", left: "90%", color: "#f472b6", dur: "6s", delay: "2.5s" },
  { w: 3, h: 3, top: "35%", left: "5%", color: "#a78bfa", dur: "9s", delay: "0s" },
  { w: 4, h: 4, top: "90%", left: "55%", color: "#60a5fa", dur: "8s", delay: "3.5s" },
  { w: 2, h: 2, top: "5%", left: "40%", color: "#34d399", dur: "7s", delay: "1s" },
  { w: 3, h: 3, top: "75%", left: "15%", color: "#f472b6", dur: "10s", delay: "2s" },
];

export default function WaveHeader() {
  const [scrollY, setScrollY] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const prevScrollY = useRef(0);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const current = window.scrollY;
      // Hide when scrolling DOWN past 80px, show when scrolling UP
      if (current > 80) {
        setHidden(current > prevScrollY.current);
      } else {
        setHidden(false);
      }
      prevScrollY.current = current;
      setScrollY(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["About", "Projects", "Skills", "Contact"];

  return (
    <header
      ref={headerRef}
      className="relative overflow-hidden min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #0f0c29, #1a1040, #0f2027, #0d1b2a, #0f0c29)",
        backgroundSize: "400% 400%",
        animation: "aurora 12s ease infinite",
      }}
    >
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

      {/* ── Glassmorphism Navbar ── */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-500 ${scrollY > 20
          ? "backdrop-blur-xl bg-black/50 border-white/10 shadow-lg shadow-black/30"
          : "backdrop-blur-md bg-white/5 border-white/5"
          }`}
        style={{
          transform: hidden ? "translateY(-100%)" : "translateY(0)",
          transition: "transform 0.4s cubic-bezier(0.4,0,0.2,1), background 0.5s, border-color 0.5s",
        }}
      >
        <div className="w-[90%] mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1 tracking-tight">
            {/* Spinning gradient ring around logo */}
            <span
              className="relative inline-flex items-center justify-center rounded-xl p-px"
              style={{
                background: "conic-gradient(from var(--angle, 0deg), #a78bfa, #60a5fa, #34d399, #f472b6, #a78bfa)",
                animation: "spinRing 3s linear infinite",
              }}
            >
              <span
                className="relative z-10 px-3 py-1 rounded-xl text-xl font-extrabold gradient-text-animated text-w"

              >
                Phya
              </span>
              {/* Outer glow */}
              <span
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                  boxShadow: "0 0 18px 3px rgba(167,139,250,0.45), 0 0 40px 8px rgba(96,165,250,0.2)",
                  animation: "pulseOrb 2.5s ease-in-out infinite",
                }}
              />
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="relative text-white/75 font-medium hover:text-white transition-colors duration-200 group text-sm uppercase tracking-wider"
                >
                  {link}
                  <span className="absolute left-0 -bottom-1 h-px w-full bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              </li>
            ))}
          </ul>



          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 bg-black/80 backdrop-blur-xl ${menuOpen ? "max-h-80 py-4" : "max-h-0"}`}>
          <div className="flex flex-col gap-1 w-[90%] mx-auto">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/80 text-lg py-3 hover:text-violet-400 transition-colors duration-200 border-b border-white/5"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}

          </div>
        </div>
      </nav>

      {/* ── Hero Content ── */}
      <div className="relative w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 text-white px-4 pt-28 pb-12 min-h-screen">

        <div className="flex justify-center lg:justify-start order-1 lg:order-1">

          <div
            className="
        animate-float-horizontal
        w-72 h-72 md:w-96 md:h-96
        rounded-full
        bg-gradient-to-r from-violet-500 via-blue-500 to-emerald-400
        p-1
        shadow-2xl
        "
          >

            <div
              className="
            w-full h-full
            rounded-full
            overflow-hidden
            bg-[#0f0c29]
            "
            >

              <Image
                src="/phya-1.jpg"
                alt="Phya"
                width={500}
                height={500}
                className="object-cover rounded-full"
                loading="eager"
                priority
              />
            </div>

          </div>

        </div>


        {/* Right Content - Text */}
        <div className="text-center lg:text-left order-2 lg:order-2">


          <h1 className="text-5xl md:text-7xl lg:text-6xl font-black leading-none tracking-tight mb-6">

            <span className="text-white">
              Hi, I'm{" "}
            </span>

            <span className="gradient-text-animated">
              Phya
            </span>

          </h1>



          <p className="text-xl md:text-2xl font-semibold mb-4 text-white/80">

            Full-Stack Developer


          </p>



          <p className="max-w-lg text-base md:text-lg leading-relaxed mb-10 text-white/55">

            I build modern web and mobile applications with a focus on
            performance, clean architecture, and great user experiences.
            I specialize in Flutter, React.js, Next.js and
            Spring Boot.

          </p>



          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">


            <a
              href="#projects"
              className="
                px-8 py-3.5 rounded-full font-bold text-white
                bg-gradient-to-r from-violet-600 via-blue-600 to-emerald-500
                hover:-translate-y-1 transition
                "
            >
              View Projects
            </a>



            <a
              href="#contact"
              className="
                px-8 py-3.5 rounded-full font-bold text-white
                border border-white/30 bg-white/5
                hover:bg-white/10 transition
                "
            >
              Get in Touch
            </a>


          </div>


        </div>


      </div>

      {/* ── Animated SVG Waves — SMIL morphing ── */}
      <div
        className="absolute bottom-0 left-0 w-full pointer-events-none overflow-hidden"
        style={{ height: "35vh" }}
        aria-hidden="true"
      >
        {/* Wave 3 — back / slowest */}
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="rgba(124,58,237,0.3)">
            <animate
              attributeName="d"
              dur="18s"
              repeatCount="indefinite"
              values="
                M0,200 C240,120 480,280 720,200 C960,120 1200,280 1440,200 L1440,320 L0,320 Z;
                M0,160 C240,240 480,100 720,180 C960,260 1200,140 1440,200 L1440,320 L0,320 Z;
                M0,200 C240,120 480,280 720,200 C960,120 1200,280 1440,200 L1440,320 L0,320 Z
              "
            />
          </path>
        </svg>

        {/* Wave 2 — mid */}
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="rgba(37,99,235,0.35)">
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              values="
                M0,240 C180,160 360,280 540,240 C720,200 900,140 1080,190 C1260,240 1380,210 1440,230 L1440,320 L0,320 Z;
                M0,210 C200,270 400,180 600,230 C800,280 1000,180 1200,230 C1350,265 1420,200 1440,215 L1440,320 L0,320 Z;
                M0,240 C180,160 360,280 540,240 C720,200 900,140 1080,190 C1260,240 1380,210 1440,230 L1440,320 L0,320 Z
              "
            />
          </path>
        </svg>

        {/* Wave 1 — front / fastest */}
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="rgba(5,150,105,0.4)">
            <animate
              attributeName="d"
              dur="8s"
              repeatCount="indefinite"
              values="
                M0,270 C160,240 320,285 480,265 C640,245 800,220 960,250 C1120,280 1300,255 1440,265 L1440,320 L0,320 Z;
                M0,255 C180,280 340,245 500,270 C660,295 820,250 980,265 C1140,280 1310,240 1440,258 L1440,320 L0,320 Z;
                M0,270 C160,240 320,285 480,265 C640,245 800,220 960,250 C1120,280 1300,255 1440,265 L1440,320 L0,320 Z
              "
            />
          </path>
        </svg>
      </div>
    </header>
  );
}
