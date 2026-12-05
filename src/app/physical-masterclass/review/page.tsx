"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  Sparkles,
  BookOpen,
  Compass,
  MessageSquareHeart,
} from "lucide-react";

export default function PhysicalMasterclassReviewPage() {
  const [name, setName] = useState("");
  const [stoodOut, setStoodOut] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [improvement, setImprovement] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!stoodOut.trim()) {
      setError("Please share what stood out for you.");
      return;
    }
    if (!nextAction.trim()) {
      setError("Please share the next action you are taking.");
      return;
    }
    if (!improvement.trim()) {
      setError("Please share what we should improve on.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/physical-masterclass/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          stoodOut: stoodOut.trim(),
          nextAction: nextAction.trim(),
          improvement: improvement.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Could not submit your review. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmittedName(name.trim());
      setName("");
      setStoodOut("");
      setNextAction("");
      setImprovement("");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#04241e] text-white selection:bg-[#c4f849] selection:text-[#04241e] relative overflow-hidden py-14 md:py-20">
      {/* Subtle Architectural Grid & Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[300px] rounded-full bg-[#c4f849]/10 blur-[120px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center sm:text-left mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#c4f849]/35 bg-[#031a15]/80 text-[11px] font-black uppercase tracking-[0.18em] text-[#c4f849] mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Physical Masterclass • Lagos
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl uppercase leading-[0.9] tracking-wide text-white">
            SHARE YOUR <span className="text-[#c4f849]">REVIEW</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl mx-auto sm:mx-0">
            Thank you for being part of the Physical Masterclass with Joseph Adeniran! Take a quick
            moment to reflect on today&apos;s session and tell us how we can serve you even better.
          </p>
        </motion.div>

        {submittedName ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-[#c4f849]/50 bg-[#031a15] p-8 sm:p-10 space-y-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#c4f849] text-[#04241e] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-[#c4f849]">
                  Feedback Received
                </p>
                <h2 className="font-display text-3xl uppercase tracking-wide text-white">
                  THANK YOU, {submittedName}!
                </h2>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              We truly appreciate your feedback and commitment to executing what you learned today.
              Keep building with clarity and conviction!
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/books"
                className="inline-flex items-center gap-2 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-6 py-3.5 transition-colors"
              >
                <BookOpen className="w-4 h-4" /> Explore Books
              </Link>
              <Link
                href="/mentorship"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#c4f849] hover:text-[#c4f849] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors"
              >
                <Compass className="w-4 h-4" /> 1-on-1 Mentorship
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="border border-white/15 bg-[#031a15] shadow-[0_24px_60px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            <div className="bg-[#18b86a] text-[#04241e] px-6 py-3 flex items-center justify-between">
              <span className="font-display text-lg sm:text-xl uppercase tracking-wider flex items-center gap-2">
                <MessageSquareHeart className="w-5 h-5" /> PARTICIPANT REFLECTION &amp; FEEDBACK
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">
                DEC 5, 2026
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[11px] font-bold uppercase tracking-widest text-[#c4f849] mb-2"
                >
                  1. Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your full name"
                  className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="stoodOut"
                  className="block text-[11px] font-bold uppercase tracking-widest text-[#c4f849] mb-2"
                >
                  2. What stood out for you? *
                </label>
                <textarea
                  id="stoodOut"
                  rows={4}
                  required
                  value={stoodOut}
                  onChange={(e) => {
                    setStoodOut(e.target.value);
                    setError("");
                  }}
                  placeholder="Share the key insight, moment, or shift that impacted you the most today..."
                  className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="nextAction"
                  className="block text-[11px] font-bold uppercase tracking-widest text-[#c4f849] mb-2"
                >
                  3. What next action are you taking? *
                </label>
                <textarea
                  id="nextAction"
                  rows={3}
                  required
                  value={nextAction}
                  onChange={(e) => {
                    setNextAction(e.target.value);
                    setError("");
                  }}
                  placeholder="What concrete decision, habit, or step will you execute immediately after today?"
                  className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="improvement"
                  className="block text-[11px] font-bold uppercase tracking-widest text-[#c4f849] mb-2"
                >
                  4. What should we improve on? *
                </label>
                <textarea
                  id="improvement"
                  rows={3}
                  required
                  value={improvement}
                  onChange={(e) => {
                    setImprovement(e.target.value);
                    setError("");
                  }}
                  placeholder="Venue, timing, Q&A, logistics, or anything we can make even better next time..."
                  className="w-full bg-[#04241e] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] transition-colors resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-400/40 text-red-200 text-xs px-4 py-3">
                  {error}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-8 py-4 transition-all hover:-translate-y-0.5 shadow-[0_8px_25px_rgba(196,248,73,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting Review...
                    </>
                  ) : (
                    <>
                      Submit My Review <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </div>
    </div>
  );
}

