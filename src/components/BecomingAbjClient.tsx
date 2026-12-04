"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  Plus,
  Minus,
  ArrowRight,
  HeartHandshake,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Mail,
  Sparkles,
  Share2,
  Compass,
  Layers,
  MessageSquare,
  Users,
} from "lucide-react";

const EVENT_TARGET_ISO = "2026-12-05T08:00:00+01:00"; // Sat 5th Dec 2026, 8:00 AM WAT

const CURRICULUM = [
  {
    code: "MODULE 01",
    tag: "FOUNDATION",
    title: "IDENTITY & CLARITY",
    description:
      "Strip away noise and borrowed ambitions. Establish a clear personal mandate and align who you are becoming with what you are called to build.",
    barClass: "bg-[#f5c518] text-[#04241e]",
    spanClass: "md:col-span-7",
  },
  {
    code: "MODULE 02",
    tag: "MINDSET",
    title: "THE LEADING MIND",
    description:
      "Dismantle invisible mental ceilings and build the cognitive discipline, focus, and conviction required to lead yourself and others at a higher level.",
    barClass: "bg-[#c4f849] text-[#04241e]",
    spanClass: "md:col-span-5",
  },
  {
    code: "MODULE 03",
    tag: "STRATEGY",
    title: "EXECUTION SYSTEMS",
    description:
      "Move beyond inspiration into repeatable process. Learn how to structure your habits, priorities, and decisions so results become predictable.",
    barClass: "bg-[#18b86a] text-[#04241e]",
    spanClass: "md:col-span-5",
  },
  {
    code: "MODULE 04",
    tag: "IMPACT",
    title: "INFLUENCE & POSITIONING",
    description:
      "Build credibility, strategic relationships, and leadership capacity that open doors and sustain lasting relevance in your career, ministry, or business.",
    barClass: "bg-[#a855f7] text-white",
    spanClass: "md:col-span-7",
  },
  {
    code: "OPEN FLOOR",
    tag: "LIVE INTERACTION",
    title: "LIVE Q&A + STRATEGY HOT-SEAT",
    description:
      "Bring your real questions, bottlenecks, and next-step decisions directly into the room for practical, unfiltered guidance from Joseph Adeniran.",
    barClass: "bg-[#e2f7d4] text-[#04241e]",
    spanClass: "md:col-span-12",
  },
];

const TAKEAWAYS = [
  {
    num: "01",
    icon: Compass,
    title: "A Clear Execution Blueprint",
    desc: "Walk out knowing exactly what to cut, what to build, and what to focus on next.",
  },
  {
    num: "02",
    icon: Layers,
    title: "Battle-Tested Frameworks",
    desc: "Repeatable mental models for decision-making, discipline, and personal authority.",
  },
  {
    num: "03",
    icon: MessageSquare,
    title: "Direct Live Q&A",
    desc: "Bring your real bottlenecks into the room and get candid, practical answers.",
  },
  {
    num: "04",
    icon: Users,
    title: "A High-Capacity Room",
    desc: "Connect in person with driven leaders, builders, and thinkers across Lagos.",
  },
];

const FAQS = [
  {
    q: "IS IT REALLY FREE?",
    a: "Yes. Attendance for the Physical Masterclass in Lagos is 100% free. However, registration is strictly required so we can reserve your seat and share venue logistics with you ahead of time.",
  },
  {
    q: "WHERE IN LAGOS IS THE VENUE?",
    a: "The masterclass holds physically in Lagos, Nigeria on Saturday, 5th December 2026 at 8:00 AM WAT. Exact venue address and check-in directions will be sent directly to all registered attendees via email and WhatsApp.",
  },
  {
    q: "WHO SHOULD ATTEND THIS MASTERCLASS?",
    a: "Emerging leaders, builders, entrepreneurs, professionals, creatives, and anyone hungry for clarity, structure, and measurable personal and leadership growth.",
  },
  {
    q: "WHAT SHOULD I COME WITH?",
    a: "Come with a notebook, a pen, your biggest questions, and a mind ready to engage and execute. Doors open early — we recommend arriving at least 20 minutes before 8:00 AM WAT.",
  },
  {
    q: "CAN I SUPPORT OR PARTNER WITH THE PROGRAM?",
    a: "Yes! Because attendance is free, voluntary partners help us cover venue, media, and logistics to keep the room accessible. You can support using the UBA account details in the Support the Program section above.",
  },
];

const MARQUEE_ITEMS = [
  "PHYSICAL MASTERCLASS",
  "LAGOS",
  "SAT. 5TH DEC, 2026",
  "8AM WAT",
  "WITH JOSEPH ADENIRAN",
  "FREE ENTRY",
  "REGISTRATION REQUIRED",
];

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): CountdownState {
  const diff = Math.max(0, new Date(EVENT_TARGET_ISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function BecomingAbjClient() {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  // Sticky bar visibility
  const [showStickyBar, setShowStickyBar] = useState(false);
  const registerSectionRef = useRef<HTMLElement | null>(null);
  const [isRegisterInView, setIsRegisterInView] = useState(false);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [expectations, setExpectations] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    registrationId: string;
    fullName: string;
    email: string;
    confirmationSent: boolean;
  } | null>(null);

  useEffect(() => {
    setCountdown(getCountdown());
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = registerSectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsRegisterInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText("2286624321");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback ignored
    }
  };

  const handleWhatsAppShare = () => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/physical-masterclass`
        : "https://nexleadershipcommunity.com/physical-masterclass";
    const text = `I just reserved my seat for the Physical Masterclass with Joseph Adeniran in Lagos (Sat. 5th Dec, 2026 • 8:00 AM WAT)! Attendance is FREE — register here: ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!fullName.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      setFormError("Please enter a valid phone / WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/physical-masterclass/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          expectations: expectations.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFormError(data.error || "Could not complete registration. Please try again.");
        setSubmitting(false);
        return;
      }

      setConfirmation({
        registrationId: data.registrationId,
        fullName: fullName.trim(),
        email: email.trim(),
        confirmationSent: Boolean(data.confirmationSent),
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setExpectations("");
    } catch {
      setFormError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="bg-[#04241e] text-white min-h-screen selection:bg-[#c4f849] selection:text-[#04241e] overflow-x-hidden pb-20 sm:pb-0">
      {/* ========================================================= */}
      {/* 1. HERO SECTION                                           */}
      {/* ========================================================= */}
      <section className="relative pt-8 md:pt-14 pb-12 md:pb-20 border-b border-white/10 overflow-hidden">
        {/* Subtle Architectural Grid & Ambient Spotlight Glows */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#c4f849]/10 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#18b86a]/10 blur-[120px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Live Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center sm:justify-start mb-4"
          >
            <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#c4f849]/35 bg-[#031a15]/80 backdrop-blur-sm text-[11px] font-black uppercase tracking-[0.18em] text-[#c4f849]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c4f849] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c4f849]" />
              </span>
              Registration Open — Lagos • Limited Seats
            </span>
          </motion.div>

          {/* Giant PHYSICAL MASTERCLASS Display Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-[#c4f849] uppercase tracking-tight leading-[0.88] text-[clamp(3.2rem,11vw,9.5rem)] text-center sm:text-left select-none drop-shadow-[0_10px_40px_rgba(196,248,73,0.14)]"
          >
            PHYSICAL MASTERCLASS
          </motion.h1>

          {/* Sub-header row: LAGOS + Event Meta + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 md:mt-7 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-md text-center sm:text-left">
              <p className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wide text-white uppercase leading-none">
                LAGOS
              </p>
              <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed">
                A free in-person{" "}
                <span className="text-white font-semibold">
                  Physical Masterclass with Joseph Adeniran
                </span>{" "}
                — built for leaders, builders, and thinkers ready to move from intention to
                disciplined execution.
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-start md:items-end gap-3">
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2.5">
                <span className="inline-block bg-white text-[#04241e] font-black text-xs uppercase tracking-wider px-3.5 py-1.5 shadow-lg">
                  SAT. 5TH DEC, 2026
                </span>
                <span className="inline-block border border-white/25 bg-[#031a15]/70 text-white font-bold text-xs uppercase tracking-wider px-3.5 py-1.5">
                  8AM WAT • FREE ENTRY
                </span>
              </div>

              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3">
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-6 py-3.5 transition-all hover:-translate-y-0.5 shadow-[0_8px_30px_rgba(196,248,73,0.25)]"
                >
                  Reserve Your Seat <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#support"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-[#c4f849] hover:text-[#c4f849] text-white font-bold text-xs uppercase tracking-widest px-5 py-3.5 transition-colors"
                >
                  Support Program
                </a>
              </div>
            </div>
          </motion.div>

          {/* Color-Blocked Hero Showcase with Official Flier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-[#031a15]/95 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            {/* Flier Column */}
            <div className="lg:col-span-6 relative bg-gradient-to-br from-[#07332a] via-[#04241e] to-[#031a15] p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/15">
              <div className="relative w-full max-w-[440px] aspect-[4/5] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.55)] border border-white/20 group">
                <Image
                  src="/PHYSICAL MASTERCLASS.png"
                  alt="Physical Masterclass with Joseph Adeniran — Sat. 5th Dec, 2026, 8AM WAT"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 440px"
                />
              </div>
            </div>

            {/* 3 Color-Blocked Editorial Pillars */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 divide-y sm:divide-y-0 sm:divide-x lg:divide-x-0 lg:divide-y divide-white/15">
              <div className="p-6 flex flex-col justify-between bg-[#f5c518]/[0.09] hover:bg-[#f5c518]/[0.15] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-[#f5c518] text-[#04241e] font-black text-[10px] uppercase tracking-widest px-2.5 py-1">
                    01 / IN-PERSON
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#f5c518]">
                    LAGOS
                  </span>
                </div>
                <div className="mt-5">
                  <h2 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-white">
                    PHYSICAL MASTERCLASS
                  </h2>
                  <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                    No distractions. One focused room in Lagos designed for deep clarity, strategy,
                    and direct interaction.
                  </p>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between bg-[#18b86a]/[0.09] hover:bg-[#18b86a]/[0.15] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-[#18b86a] text-[#04241e] font-black text-[10px] uppercase tracking-widest px-2.5 py-1">
                    02 / FACILITATOR
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#18b86a]">
                    LIVE TEACHING
                  </span>
                </div>
                <div className="mt-5">
                  <h2 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-white">
                    JOSEPH ADENIRAN
                  </h2>
                  <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                    Practical leadership frameworks, mindset architecture, and unfiltered Q&amp;A
                    from years of raising leaders.
                  </p>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between bg-[#a855f7]/[0.09] hover:bg-[#a855f7]/[0.15] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-[#a855f7] text-white font-black text-[10px] uppercase tracking-widest px-2.5 py-1">
                    03 / ACCESS
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#d8b4fe]">
                    FREE ENTRY
                  </span>
                </div>
                <div className="mt-5">
                  <h2 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-white">
                    REGISTRATION REQUIRED
                  </h2>
                  <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                    Attendance is completely free, but seats are limited. Register below to confirm
                    your seat and receive venue updates.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. WHO IS TEACHING                                        */}
      {/* ========================================================= */}
      <section className="py-16 md:py-24 bg-[#04241e] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mb-10"
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide text-white">
              WHO IS TEACHING
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/65 max-w-xl">
              Learn directly from a practitioner committed to raising disciplined, purpose-driven
              leaders.
            </p>
          </motion.div>

          {/* Magazine-Grade Instructor Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="border border-white/15 bg-[#031a15] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
          >
            {/* Vibrant Accent Header Bar */}
            <div className="bg-[#18b86a] text-[#04241e] px-5 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xl sm:text-2xl uppercase tracking-wider">
                JOSEPH ADENIRAN
              </span>
              <span className="text-[11px] font-black uppercase tracking-widest">
                LEAD FACILITATOR • NEXLEADERSHIP COMMUNITY
              </span>
            </div>

            <div className="p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Magazine-Framed Portrait with Soft Dark Vignette */}
              <div className="md:col-span-4">
                <div className="relative aspect-[4/5] w-full max-w-[310px] mx-auto p-[2px] bg-gradient-to-b from-[#c4f849] via-[#18b86a] to-[#04241e] shadow-[0_18px_50px_rgba(24,184,106,0.2)] group">
                  <div className="relative w-full h-full overflow-hidden bg-[#04241e]">
                    <Image
                      src="/0W5A5829.jpg.jpeg"
                      alt="Joseph Adeniran"
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 310px, 320px"
                    />
                    {/* Soft bottom-up dark fade for seamless editorial blend */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#031a15] via-[#031a15]/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#c4f849]">
                        HOST • LAGOS
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                        DEC 5, 2026
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="md:col-span-8 space-y-4 text-sm sm:text-base text-white/80 leading-relaxed">
                <p className="text-white font-semibold text-base sm:text-lg leading-snug">
                  Joseph Adeniran is a leadership mentor, author, and founder of NexLeadership
                  Community — dedicated to equipping high-capacity individuals with the clarity,
                  systems, and spiritual depth required for lasting impact.
                </p>
                <p>
                  Author of transformational books including <em>The Leading Mind</em>,{" "}
                  <em>Kingdom Power and Blessing</em>, <em>One of a Kind</em>, and{" "}
                  <em>The Rod of Strength</em>, Joseph has mentored emerging leaders, entrepreneurs,
                  and professionals across Nigeria and beyond.
                </p>
                <p>
                  At the <strong>Physical Masterclass</strong>, he brings his proven frameworks into
                  a single, intensive physical room — breaking down the exact mental shifts,
                  execution disciplines, and positioning principles that turn raw potential into
                  measurable authority.
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  {[
                    "Leadership Strategy",
                    "Mind Transformation",
                    "Personal Execution",
                    "1-on-1 Mentorship",
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 border border-[#18b86a]/40 text-[#c4f849] bg-[#18b86a]/10"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. ELECTRIC LIME MARQUEE TICKER                           */}
      {/* ========================================================= */}
      <div className="bg-[#c4f849] text-[#04241e] py-3 overflow-hidden border-y border-[#04241e]/20">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={idx}
                className="font-display text-lg sm:text-xl uppercase tracking-wider flex items-center gap-8"
              >
                <span>{item}</span>
                <span className="text-sm">•</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. EDITORIAL MANIFESTO SECTION                            */}
      {/* ========================================================= */}
      <section className="py-20 md:py-28 bg-[#031a15] border-b border-white/10 relative overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full bg-[#c4f849]/[0.05] blur-[120px]" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl uppercase leading-[0.95] tracking-wide text-white max-w-3xl"
          >
            ASK HOW THEY GOT THERE, AND NO TWO ANSWERS MATCH.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 md:mt-12 md:ml-auto max-w-lg text-sm sm:text-base text-white/75 leading-relaxed space-y-4"
          >
            <p>
              Most people wait for a lucky break or copy surface-level habits from people whose
              seasons, wiring, and assignments look nothing like theirs.
            </p>
            <p>
              Real growth is never accidental. Behind every person who builds enduring influence is
              a deliberate inner architecture — a process of becoming before doing.
            </p>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-12 md:mt-16 border-l-4 border-[#c4f849] pl-6 sm:pl-8 max-w-4xl"
          >
            <p className="font-display text-2xl sm:text-4xl md:text-5xl uppercase leading-[1.05] tracking-wide text-[#c4f849]">
              IF THE DESTINATION IS NOT PREDICTABLE THROUGH A PROCESS YOU CAN PUT SOMEONE THROUGH,
              THEN IT WAS NEVER A CURRICULUM.
            </p>
          </motion.blockquote>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. THE CURRICULUM                                         */}
      {/* ========================================================= */}
      <section className="py-16 md:py-24 bg-[#04241e] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mb-10"
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide text-white">
              THE CURRICULUM
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/65 max-w-xl">
              Four focused teaching blocks plus an open strategy floor — engineered to leave you
              with clarity and an actionable blueprint.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {CURRICULUM.map((mod, idx) => (
              <motion.div
                key={mod.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${mod.spanClass} border border-white/15 hover:border-[#c4f849]/50 bg-[#031a15] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.4)]`}
              >
                <div
                  className={`${mod.barClass} px-5 py-2.5 flex items-center justify-between gap-2`}
                >
                  <span className="font-display text-base sm:text-lg uppercase tracking-wider">
                    {mod.code}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-80">
                    {mod.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. LIVE COUNTDOWN & EVENT DETAILS STRIP                   */}
      {/* ========================================================= */}
      <section className="py-14 md:py-20 bg-[#031a15] border-b border-white/10 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 w-[380px] h-[220px] rounded-full bg-[#c4f849]/[0.08] blur-[110px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
            {/* Live Countdown */}
            <div className="flex items-center gap-5 sm:gap-8">
              {[
                { label: "DAYS", value: countdown ? pad(countdown.days) : "--" },
                { label: "HOURS", value: countdown ? pad(countdown.hours) : "--" },
                { label: "MINS", value: countdown ? pad(countdown.minutes) : "--" },
                { label: "SECS", value: countdown ? pad(countdown.seconds) : "--" },
              ].map((unit) => (
                <div key={unit.label} className="text-center sm:text-left">
                  <div className="font-display text-4xl sm:text-5xl md:text-6xl text-[#c4f849] leading-none drop-shadow-[0_4px_24px_rgba(196,248,73,0.2)]">
                    {unit.value}
                  </div>
                  <div className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-white/50">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#register"
                className="bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-6 py-3.5 transition-all hover:-translate-y-0.5 shadow-[0_8px_25px_rgba(196,248,73,0.2)]"
              >
                Reserve Your Seat
              </a>
              <a
                href="#support"
                className="border border-white/25 hover:border-[#c4f849] hover:text-[#c4f849] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors"
              >
                Support the Program
              </a>
            </div>
          </div>

          {/* 4-column Event Details Strip */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#c4f849] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                  Date
                </p>
                <p className="font-display text-lg uppercase tracking-wide text-white mt-0.5">
                  SAT. 5TH DEC, 2026
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#c4f849] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                  Time
                </p>
                <p className="font-display text-lg uppercase tracking-wide text-white mt-0.5">
                  8:00 AM WAT
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#c4f849] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                  Location
                </p>
                <p className="font-display text-lg uppercase tracking-wide text-white mt-0.5">
                  LAGOS, NIGERIA
                </p>
                <p className="text-[11px] text-white/55">Venue sent upon registration</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Ticket className="w-4 h-4 text-[#c4f849] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                  Admission
                </p>
                <p className="font-display text-lg uppercase tracking-wide text-[#c4f849] mt-0.5">
                  FREE ENTRY
                </p>
                <p className="text-[11px] text-white/55">Registration required</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. WHAT YOU'LL WALK AWAY WITH                             */}
      {/* ========================================================= */}
      <section className="py-14 md:py-20 bg-[#04241e] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[#c4f849] font-black text-[11px] uppercase tracking-[0.2em] mb-2">
                <Sparkles className="w-3.5 h-3.5" /> WHY BE IN THE ROOM
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide text-white">
                WHAT YOU&apos;LL WALK AWAY WITH
              </h2>
            </div>
            <p className="text-xs text-white/55 max-w-xs">
              One focused morning in Lagos designed to pay dividends all year.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TAKEAWAYS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="border border-white/15 bg-[#031a15] p-5 hover:border-[#c4f849]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 bg-[#c4f849]/10 border border-[#c4f849]/30 text-[#c4f849] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-display text-lg text-white/25">{item.num}</span>
                  </div>
                  <h3 className="font-display text-xl uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. RESERVE YOUR SEAT (REGISTRATION FORM)                  */}
      {/* ========================================================= */}
      <section
        id="register"
        ref={registerSectionRef}
        className="py-16 md:py-24 bg-[#04241e] border-b border-white/10 scroll-mt-20 relative"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <span className="inline-block text-[#c4f849] font-black text-[11px] uppercase tracking-[0.2em] mb-3">
                FREE • REGISTRATION REQUIRED
              </span>
              <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.92] tracking-wide text-white">
                RESERVE
                <br />
                YOUR SEAT
              </h2>
              <p className="mt-5 text-sm text-white/75 leading-relaxed">
                Fill out the form to lock in your spot for the{" "}
                <strong className="text-white">Physical Masterclass</strong> in Lagos on Saturday,
                5th December 2026 at 8:00 AM WAT.
              </p>
              <p className="mt-3 text-xs text-white/55 leading-relaxed">
                You&apos;ll receive an instant confirmation email with your registration ID, and
                exact Lagos venue directions before the event.
              </p>
            </div>

            {/* Right Form / Confirmation Card */}
            <div className="lg:col-span-7">
              {confirmation ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="border border-[#c4f849]/50 bg-[#031a15] p-8 sm:p-10 space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#c4f849] text-[#04241e] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-[#c4f849]">
                        Registration Confirmed
                      </p>
                      <h3 className="font-display text-3xl uppercase tracking-wide text-white">
                        YOU&apos;RE IN, {confirmation.fullName}!
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-white/80 leading-relaxed">
                    Your seat for the{" "}
                    <strong className="text-white">Physical Masterclass</strong> in Lagos (Sat. 5th
                    Dec, 2026 • 8:00 AM WAT) has been reserved.
                  </p>

                  <div className="bg-[#04241e] border border-white/10 p-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55 text-xs uppercase tracking-wider">
                        Registration ID
                      </span>
                      <span className="font-mono font-bold text-[#c4f849]">
                        {confirmation.registrationId}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55 text-xs uppercase tracking-wider">Email</span>
                      <span className="text-white font-medium break-all">
                        {confirmation.email}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55 text-xs uppercase tracking-wider">
                        Confirmation Email
                      </span>
                      <span className="text-white font-medium flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#c4f849]" />
                        {confirmation.confirmationSent ? "Sent to your inbox" : "Recorded"}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-white/10 space-y-1.5">
                      <span className="text-white/55 text-xs uppercase tracking-wider block">
                        Confirmed Venue
                      </span>
                      <p className="text-[#c4f849] font-bold">SQUAD STUDIO</p>
                      <p className="text-white/85 text-xs leading-relaxed">
                        2nd Floor, Rikaz Shopping Plaza, Salvation bus stop, Opebi, Ikeja, Lagos
                      </p>
                      <a
                        href="https://maps.app.goo.gl/bfBHHYxngyijcZjN6"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c4f849] underline hover:text-[#d5ff6b] pt-1"
                      >
                        <MapPin className="w-3.5 h-3.5" /> Open in Google Maps
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleWhatsAppShare}
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#2be06f] text-[#04241e] font-black text-xs uppercase tracking-widest px-5 py-3 transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Invite a Friend on WhatsApp
                    </button>
                    <a
                      href="#support"
                      className="bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-5 py-3 transition-colors"
                    >
                      Support the Program
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="border border-white/25 hover:border-[#c4f849] hover:text-[#c4f849] text-white font-bold text-xs uppercase tracking-widest px-5 py-3 transition-colors"
                    >
                      Register Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="border border-white/15 bg-[#031a15] p-6 sm:p-8 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
                >
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setFormError("");
                      }}
                      placeholder="Enter your full name"
                      className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setFormError("");
                        }}
                        placeholder="you@example.com"
                        className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setFormError("");
                        }}
                        placeholder="+234 800 000 0000"
                        className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="expectations"
                      className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-2"
                    >
                      What are you hoping to gain?{" "}
                      <span className="text-white/35 normal-case font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="expectations"
                      rows={4}
                      value={expectations}
                      onChange={(e) => setExpectations(e.target.value)}
                      placeholder="Share a key question, goal, or area you want clarity on..."
                      className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors resize-none"
                    />
                  </div>

                  {formError && (
                    <div className="bg-red-500/10 border border-red-400/40 text-red-200 text-xs px-4 py-3">
                      {formError}
                    </div>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-8 py-4 transition-all hover:-translate-y-0.5 shadow-[0_8px_25px_rgba(196,248,73,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Reserving Seat...
                        </>
                      ) : (
                        <>
                          Reserve My Seat <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-white/45">
                      Instant confirmation sent to your email.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. SUPPORT THE PROGRAM (ACCOUNT DETAILS)                  */}
      {/* ========================================================= */}
      <section
        id="support"
        className="py-16 md:py-24 bg-[#031a15] border-b border-white/10 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="border border-[#f5c518]/40 bg-[#04241e] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
          >
            <div className="bg-[#f5c518] text-[#04241e] px-6 py-3 flex items-center justify-between gap-3">
              <span className="font-display text-xl sm:text-2xl uppercase tracking-wider flex items-center gap-2.5">
                <HeartHandshake className="w-5 h-5" /> SUPPORT THE PROGRAM
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">
                VOLUNTARY PARTNERSHIP
              </span>
            </div>

            <div className="p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-white">
                  HELP KEEP THIS ROOM FREE FOR LAGOS
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Attendance at the{" "}
                  <strong className="text-white">Physical Masterclass</strong> in Lagos is
                  completely free. If you feel led to support the vision, venue, and logistics of
                  this program, you can give using the bank details provided.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-[#031a15] border border-white/15 p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white/50">
                      Account Name
                    </span>
                    <span className="font-bold text-white text-sm sm:text-base">
                      Joseph Adeniran Oluwaseun
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white/50">
                      Account Number
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-black text-xl sm:text-2xl tracking-wider text-[#c4f849]">
                        2286624321
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-[#c4f849] hover:text-[#04241e] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white/50">
                      Bank
                    </span>
                    <span className="font-bold text-white text-sm sm:text-base">
                      United Bank of Africa (UBA)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 10. BEFORE YOU ASK (FAQ ACCORDION)                        */}
      {/* ========================================================= */}
      <section className="py-16 md:py-24 bg-[#04241e] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-4xl sm:text-5xl uppercase leading-[0.95] tracking-wide text-white">
                BEFORE
                <br />
                YOU ASK
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/15 border-y border-white/15">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <span className="font-display text-lg sm:text-xl uppercase tracking-wide text-white group-hover:text-[#c4f849] transition-colors">
                        {item.q}
                      </span>
                      <span className="text-[#c4f849] shrink-0">
                        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-white/70 leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 11. GIANT PHYSICAL MASTERCLASS FOOTER BANNER              */}
      {/* ========================================================= */}
      <section className="pt-14 pb-12 bg-[#031a15]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="font-display text-[#c4f849] uppercase tracking-tight leading-[0.88] text-[clamp(3.2rem,11vw,9.5rem)] text-center sm:text-left select-none">
            PHYSICAL MASTERCLASS
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/55">
            <p className="font-bold uppercase tracking-widest text-white/80">
              LAGOS • SAT. 5TH DEC, 2026 • 8:00 AM WAT
            </p>
            <p>Physical Masterclass with Joseph Adeniran — NexLeadership Community</p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* STICKY FLOATING "RESERVE SEAT" BAR (AUTO-HIDES AT FORM)   */}
      {/* ========================================================= */}
      <AnimatePresence>
        {showStickyBar && !isRegisterInView && !confirmation && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-0 inset-x-0 z-50 border-t border-[#c4f849]/30 bg-[#031a15]/95 backdrop-blur-md shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base uppercase tracking-wide text-white truncate">
                  PHYSICAL MASTERCLASS • LAGOS
                </p>
                <p className="text-[11px] text-[#c4f849] font-bold uppercase tracking-wider">
                  SAT. 5TH DEC • 8AM WAT • FREE
                </p>
              </div>
              <a
                href="#register"
                className="shrink-0 inline-flex items-center gap-1.5 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-4 sm:px-6 py-2.5 sm:py-3 transition-colors"
              >
                Reserve Seat <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
