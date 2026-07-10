"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Data ─────────────────────────────────────────────────── */

const SKILLS = [
    { name: "Flutter", level: 90, color: "#60a5fa" },
    { name: "Spring Boot", level: 85, color: "#fbbf24" },
    { name: "React.js", level: 80, color: "#a78bfa" },
    { name: "Next.js", level: 80, color: "#34d399" },
    { name: "TypeScript", level: 80, color: "#f472b6" },
    { name: "PostgreSQL", level: 75, color: "#60a5fa" },
    { name: "Docker", level: 70, color: "#a78bfa" },

];

const PARTICLES = [
    { w: 6, h: 6, top: "8%", left: "6%", color: "#a78bfa", dur: "12s", delay: "0s" },
    { w: 3, h: 3, top: "18%", left: "92%", color: "#60a5fa", dur: "9s", delay: "1s" },
    { w: 4, h: 4, top: "30%", left: "12%", color: "#34d399", dur: "10s", delay: "2s" },
    { w: 2, h: 2, top: "42%", left: "95%", color: "#f472b6", dur: "8s", delay: "1.5s" },
    { w: 5, h: 5, top: "55%", left: "8%", color: "#60a5fa", dur: "11s", delay: "3s" },
    { w: 3, h: 3, top: "68%", left: "88%", color: "#34d399", dur: "7s", delay: "2.5s" },
    { w: 4, h: 4, top: "82%", left: "15%", color: "#a78bfa", dur: "10s", delay: "4s" },
    { w: 2, h: 2, top: "92%", left: "90%", color: "#f472b6", dur: "9s", delay: "0.8s" },

    { w: 3, h: 3, top: "12%", left: "32%", color: "#60a5fa", dur: "13s", delay: "1.8s" },
    { w: 5, h: 5, top: "22%", left: "70%", color: "#34d399", dur: "11s", delay: "3.2s" },
    { w: 2, h: 2, top: "48%", left: "28%", color: "#f472b6", dur: "8s", delay: "2.2s" },
    { w: 4, h: 4, top: "62%", left: "72%", color: "#a78bfa", dur: "10s", delay: "1.2s" },
    { w: 3, h: 3, top: "78%", left: "42%", color: "#60a5fa", dur: "9s", delay: "2.8s" },
    { w: 5, h: 5, top: "88%", left: "62%", color: "#34d399", dur: "12s", delay: "4.5s" },
    { w: 6, h: 6, top: "8%", left: "94%", color: "#a78bfa", dur: "12s", delay: "0s" },
    { w: 3, h: 3, top: "18%", left: "8%", color: "#60a5fa", dur: "9s", delay: "1s" },
    { w: 4, h: 4, top: "30%", left: "88%", color: "#34d399", dur: "10s", delay: "2s" },
    { w: 2, h: 2, top: "42%", left: "5%", color: "#f472b6", dur: "8s", delay: "1.5s" },
    { w: 5, h: 5, top: "55%", left: "92%", color: "#60a5fa", dur: "11s", delay: "3s" },
    { w: 3, h: 3, top: "68%", left: "12%", color: "#34d399", dur: "7s", delay: "2.5s" },
    { w: 4, h: 4, top: "82%", left: "85%", color: "#a78bfa", dur: "10s", delay: "4s" },
    { w: 2, h: 2, top: "92%", left: "10%", color: "#f472b6", dur: "9s", delay: "0.8s" },

    { w: 3, h: 3, top: "12%", left: "68%", color: "#60a5fa", dur: "13s", delay: "1.8s" },
    { w: 5, h: 5, top: "22%", left: "30%", color: "#34d399", dur: "11s", delay: "3.2s" },
    { w: 2, h: 2, top: "48%", left: "72%", color: "#f472b6", dur: "8s", delay: "2.2s" },
    { w: 4, h: 4, top: "62%", left: "28%", color: "#a78bfa", dur: "10s", delay: "1.2s" },
    { w: 3, h: 3, top: "78%", left: "58%", color: "#60a5fa", dur: "9s", delay: "2.8s" },
    { w: 5, h: 5, top: "88%", left: "38%", color: "#34d399", dur: "12s", delay: "4.5s" },
];

const TECH_BADGES = [
    { label: "Flutter", icon: "🐦" },
    { label: "React", icon: "⚛️" },
    { label: "Next.js", icon: "▲" },
    { label: "TypeScript", icon: "🔷" },
    { label: "Spring Boot", icon: "🍃" },
    { label: "PostgreSQL", icon: "🐘" },
    { label: "Docker", icon: "🐳" },
    { label: "Figma", icon: "🎨" },
    { label: "Git", icon: "🔀" },
];

const PROJECTS = [
    {
        title: "E-Commerce Platform",
        desc: "Full-stack marketplace built with Next.js, Spring Boot, and PostgreSQL. Features real-time inventory,QR payments, and an admin dashboard.",
        tags: ["Next.js", "Spring Boot", "PostgreSQL"],
        accent: "#a78bfa",
        emoji: "🛒",
        link: "#",
    },
    {
        title: "Flutter Social App",
        desc: "Cross-platform mobile social network with real-time messaging (Firebase), stories, and feed — published on iOS & Android.",
        tags: ["Flutter", "Firebase", "Dart", "BLoC"],
        accent: "#60a5fa",
        emoji: "📱",
        link: "#",
    },
    {
        title: "DevOps Dashboard",
        desc: "Kubernetes cluster monitoring dashboard with live metrics, log streaming, and one-click deploy pipelines.",
        tags: ["React", "Docker", "K8s"],
        accent: "#34d399",
        emoji: "🖥️",
        link: "#",
    },
    {
        title: "AI Code Review Bot",
        desc: "GitHub bot powered by OpenAI that auto-reviews pull requests, suggests improvements, and detects common security issues.",
        tags: ["TypeScript", "OpenAI", "GitHub API"],
        accent: "#f472b6",
        emoji: "🤖",
        link: "#",
    },
    {
        title: "Portfolio CMS",
        desc: "Headless CMS built for developers — Markdown/MDX support, live preview, and Vercel edge deployment.",
        tags: ["Next.js", "MDX", "TypeScript"],
        accent: "#fbbf24",
        emoji: "📝",
        link: "#",
    },
    {
        title: "Real-time Chat API",
        desc: "WebSocket-powered chat API with end-to-end encryption, presence tracking, and room management.",
        tags: ["Node.js", "WebSocket", "Redis"],
        accent: "#c084fc",
        emoji: "💬",
        link: "#",
    },
];

/* ─── Intersection helper ───────────────────────────────────── */
function useInView(threshold = 0.15) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return { ref, visible };
}

/* ─── Animated skill bar ────────────────────────────────────── */
function SkillBar({
    skill,
    index,
    visible,
}: {
    skill: (typeof SKILLS)[0];
    index: number;
    visible: boolean;
}) {
    return (
        <div
            className="flex flex-col gap-1.5"
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`,
            }}
        >
            <div className="flex justify-between text-sm">
                <span className="text-white/80 font-medium">{skill.name}</span>
                <span className="font-semibold" style={{ color: skill.color }}>
                    {skill.level}%
                </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                        width: visible ? `${skill.level}%` : "0%",
                        background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
                        boxShadow: `0 0 8px ${skill.color}66`,
                        transitionDelay: `${index * 0.08 + 0.2}s`,
                    }}
                />
            </div>
        </div>
    );
}

/* ─── Section heading ───────────────────────────────────────── */
function SectionHeading({
    eyebrow,
    title,
    subtitle,
}: {
    eyebrow: string;
    title: string;
    subtitle?: string;
}) {
    const { ref, visible } = useInView();
    return (
        <div
            ref={ref}
            className="text-center mb-10"
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
        >

            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                {title}
            </h2>
            {subtitle && (
                <p className="text-white/50 max-w-xl mx-auto text-base">{subtitle}</p>
            )}
        </div>
    );
}

/* ─── Main component ─────────────────────────────────────────── */
export default function HeroSection() {
    const { ref: aboutRef, visible: aboutVisible } = useInView();
    const { ref: projectsRef, visible: projectsVisible } = useInView();
    const { ref: skillsRef, visible: skillsVisible } = useInView();

    return (
        <main
            className="relative"
            style={{
                background:
                    "linear-gradient(135deg, #0f0c29, #1a1040, #0f2027, #0d1b2a, #0f0c29)",
                backgroundSize: "400% 400%",
                animation: "aurora 12s ease infinite",
            }}
        >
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

            {/* ═══════════════════════════════════════
          ABOUT
      ═══════════════════════════════════════ */}
            <section id="about" className="relative py-16 overflow-hidden">

                {/* Ambient orb */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: 600,
                        height: 600,
                        top: "50%",
                        left: "-15%",
                        transform: "translateY(-50%)",
                        background:
                            "radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                />

                <div className="relative z-10 w-[90%] max-w-6xl mx-auto">
                    <SectionHeading
                        eyebrow="About Me"
                        title="Turning ideas into reality"
                        subtitle="I'm a passionate developer who loves crafting elegant solutions to complex problems."
                    />

                    <div
                        ref={aboutRef}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    >
                        {/* Left — bio card */}
                        <div
                            className="rounded-3xl p-8"
                            style={{
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                backdropFilter: "blur(12px)",
                                opacity: aboutVisible ? 1 : 0,
                                transform: aboutVisible ? "translateX(0)" : "translateX(-40px)",
                                transition: "opacity 0.8s ease, transform 0.8s ease",
                            }}
                        >
                            <p className="text-white/70 text-lg leading-relaxed mb-6">
                                Hey! I&apos;m{" "}
                                <span className="gradient-text-animated font-semibold">
                                    Phya
                                </span>
                                , a full-stack developer , I build robust, scalable web and mobile
                                applications with a focus on clean architecture and exceptional
                                user experiences.
                            </p>
                            <p className="text-white/60 text-base leading-relaxed mb-8">
                                I specialize in{" "}
                                <span className="text-blue-400 font-medium">Flutter</span>,{" "}
                                <span className="text-violet-400 font-medium">React.js</span>,{" "}
                                <span className="text-emerald-400 font-medium">Next.js</span>,
                                and{" "}
                                <span className="text-yellow-400 font-medium">Spring Boot</span>
                                . While I enjoy building modern web and mobile applications,
                                my true passion is backend development designing scalable
                                architectures, secure APIs, and high-performance systems. In my
                                free time, I enjoy playing sports and exploring new technologies.
                            </p>

                            {/* Stats row */}
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { value: "3+", label: "Years Exp." },
                                    { value: "20+", label: "Projects" },
                                    { value: "8+", label: "Technologies" },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="text-center py-4 rounded-2xl"
                                        style={{
                                            background: "rgba(167,139,250,0.08)",
                                            border: "1px solid rgba(167,139,250,0.15)",
                                        }}
                                    >
                                        <div className="text-2xl font-black gradient-text-animated">
                                            {stat.value}
                                        </div>
                                        <div className="text-white/45 text-xs mt-1">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right — tech badges */}
                        <div
                            style={{
                                opacity: aboutVisible ? 1 : 0,
                                transform: aboutVisible
                                    ? "translateX(0)"
                                    : "translateX(40px)",
                                transition:
                                    "opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s",
                            }}
                        >
                            <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-6 text-center lg:text-left">
                                Technologies I work with
                            </h3>
                            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                {TECH_BADGES.map((tech) => (
                                    <span
                                        key={tech.label}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white/80 transition-all duration-300 hover:text-white hover:-translate-y-1 cursor-default"
                                        style={{
                                            background: "rgba(255,255,255,0.05)",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                        }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLElement).style.background =
                                                "rgba(167,139,250,0.15)";
                                            (e.currentTarget as HTMLElement).style.borderColor =
                                                "rgba(167,139,250,0.4)";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLElement).style.background =
                                                "rgba(255,255,255,0.05)";
                                            (e.currentTarget as HTMLElement).style.borderColor =
                                                "rgba(255,255,255,0.1)";
                                        }}
                                    >
                                        <span>{tech.icon}</span>
                                        {tech.label}
                                    </span>
                                ))}
                            </div>

                            {/* CTA */}
                            <div className="mt-10 flex gap-4 justify-center lg:justify-start">
                                <a
                                    href="/resume.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:-translate-y-1"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, #7c3aed, #2563eb)",
                                        boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
                                    }}
                                >
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    Download CV
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:bg-white/10 hover:-translate-y-1"
                                    style={{
                                        border: "1px solid rgba(255,255,255,0.2)",
                                        background: "rgba(255,255,255,0.04)",
                                    }}
                                >
                                    Let&apos;s Talk
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
          PROJECTS
      ═══════════════════════════════════════ */}
            <section id="projects" className="relative py-16 overflow-hidden">
                {/* Ambient orb */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: 700,
                        height: 700,
                        top: "30%",
                        right: "-20%",
                        background:
                            "radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)",
                        filter: "blur(80px)",
                    }}
                />

                <div className="relative z-10 w-[90%] max-w-6xl mx-auto">
                    <SectionHeading
                        eyebrow="My Work"
                        title="Featured Projects"
                        subtitle="A selection of projects I've built — from mobile apps to full-stack platforms."
                    />

                    <div
                        ref={projectsRef}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {PROJECTS.map((p, i) => (
                            <a
                                key={p.title}
                                href={p.link}
                                className="group relative rounded-2xl overflow-hidden flex flex-col"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    backdropFilter: "blur(10px)",
                                    opacity: projectsVisible ? 1 : 0,
                                    transform: projectsVisible
                                        ? "translateY(0)"
                                        : "translateY(40px)",
                                    transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
                                }}
                                onMouseEnter={(e) => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.borderColor = `${p.accent}55`;
                                    el.style.boxShadow = `0 20px 60px ${p.accent}22`;
                                    el.style.transform = "translateY(-6px)";
                                }}
                                onMouseLeave={(e) => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.borderColor = "rgba(255,255,255,0.07)";
                                    el.style.boxShadow = "none";
                                    el.style.transform = "translateY(0)";
                                }}
                            >
                                {/* Accent top bar */}
                                <div
                                    style={{
                                        height: 3,
                                        background: `linear-gradient(90deg, ${p.accent}, transparent)`,
                                    }}
                                />

                                <div className="p-6 flex flex-col flex-1">
                                    {/* Icon + title */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <span className="text-3xl leading-none">{p.emoji}</span>
                                        <h3
                                            className="font-bold text-lg leading-tight"
                                            style={{ color: "rgba(255,255,255,0.9)" }}
                                        >
                                            {p.title}
                                        </h3>
                                    </div>

                                    <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">
                                        {p.desc}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {p.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs px-2.5 py-1 rounded-full font-medium"
                                                style={{
                                                    background: `${p.accent}18`,
                                                    color: p.accent,
                                                    border: `1px solid ${p.accent}33`,
                                                }}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Arrow link */}
                                    <div
                                        className="flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all duration-200"
                                        style={{ color: p.accent }}
                                    >
                                        View Project
                                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                            <path
                                                d="M3 8h10M9 4l4 4-4 4"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
          SKILLS
      ═══════════════════════════════════════ */}
            <section id="skills" className="relative py-16 overflow-hidden">
                {/* Ambient orb */}

                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: 600,
                        height: 600,
                        bottom: "0%",
                        left: "20%",
                        background:
                            "radial-gradient(circle, rgba(52,211,153,0.1) 0%, transparent 70%)",
                        filter: "blur(80px)",
                    }}
                />

                <div className="relative z-10 w-[90%] max-w-4xl mx-auto">
                    <SectionHeading
                        eyebrow="Skills"
                        title="What I Bring to the Table"
                        subtitle="Proficiency levels across the technologies I use day-to-day."
                    />

                    <div
                        ref={skillsRef}
                        className="rounded-3xl p-8 md:p-12"
                        style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.07)",
                            backdropFilter: "blur(12px)",
                        }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {SKILLS.map((skill, i) => (
                                <SkillBar
                                    key={skill.name}
                                    skill={skill}
                                    index={i}
                                    visible={skillsVisible}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Divider wave into Footer ─────────────────────── */}
            <div
                className="relative overflow-hidden pointer-events-none"
                style={{ height: 80 }}
                aria-hidden
            >
                <svg
                    viewBox="0 0 1440 80"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 w-full h-full"
                >
                    <path
                        d="M0,40 C240,80 480,10 720,50 C960,90 1200,20 1440,50 L1440,80 L0,80 Z"
                        fill="rgba(167,139,250,0.06)"
                    />
                    <path
                        d="M0,55 C360,20 720,75 1080,45 C1260,30 1380,55 1440,55 L1440,80 L0,80 Z"
                        fill="rgba(96,165,250,0.05)"
                    />
                </svg>
            </div>
        </main>
    );
}