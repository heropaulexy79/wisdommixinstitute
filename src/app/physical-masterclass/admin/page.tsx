"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import {
  Lock,
  Download,
  RefreshCw,
  Send,
  Users,
  Search,
  Loader2,
  CheckCircle2,
  AlertCircle,
  LogOut,
  ArrowLeft,
  Mail,
} from "lucide-react";

interface Registration {
  id: string;
  registrationId: string;
  fullName: string;
  email: string;
  phone: string;
  expectations: string;
  createdAt: string;
}

type AdminEmailMode = "tonight" | "morning" | "venue";

const EMAIL_MODE_LABELS: Record<AdminEmailMode, { tab: string; button: string; confirm: string }> = {
  tonight: {
    tab: "Tonight's Reminder (Eve)",
    button: "Send Tonight's Reminder",
    confirm: "tonight's reminder + venue",
  },
  morning: {
    tab: "Tomorrow Morning (Today 8AM!)",
    button: "Send Morning Reminder",
    confirm: "this morning's 'Happening Today' reminder + venue",
  },
  venue: {
    tab: "Venue Announcement",
    button: "Send Venue Announcement",
    confirm: "venue details",
  },
};

const STORAGE_KEY = "becoming_lagos_admin_secret";

export default function BecomingLagosAdminPage() {
  const [passcodeInput, setPasscodeInput] = useState("");
  const [adminSecret, setAdminSecret] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [search, setSearch] = useState("");
  const [downloading, setDownloading] = useState(false);

  // Venue / Reminder broadcast state
  const [emailType, setEmailType] = useState<AdminEmailMode>("tonight");
  const [venueName, setVenueName] = useState(
    process.env.NEXT_PUBLIC_MASTERCLASS_VENUE_NAME || "SQUAD STUDIO"
  );
  const [venueAddress, setVenueAddress] = useState(
    process.env.NEXT_PUBLIC_MASTERCLASS_VENUE_ADDRESS ||
      "2nd Floor, Rikaz Shopping Plaza, Salvation bus stop, Opebi, Ikeja, Lagos"
  );
  const [mapsLink, setMapsLink] = useState(
    process.env.NEXT_PUBLIC_MASTERCLASS_MAPS_LINK ||
      "https://maps.app.goo.gl/bfBHHYxngyijcZjN6"
  );
  const [extraNote, setExtraNote] = useState("");
  const [sendingVenue, setSendingVenue] = useState(false);
  const [venueResult, setVenueResult] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const fetchRegistrations = async (secret: string) => {
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/physical-masterclass/admin/registrations", {
        headers: { "x-admin-secret": secret },
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Unauthorized.");
        setAdminSecret("");
        sessionStorage.removeItem(STORAGE_KEY);
        return false;
      }
      setRegistrations(data.registrations || []);
      setAdminSecret(secret);
      sessionStorage.setItem(STORAGE_KEY, secret);
      return true;
    } catch {
      setAuthError("Network error while loading registrations.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      fetchRegistrations(saved);
    }
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) {
      setAuthError("Please enter the admin passcode.");
      return;
    }
    await fetchRegistrations(passcodeInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAdminSecret("");
    setPasscodeInput("");
    setRegistrations([]);
  };

  const handleDownloadCsv = async () => {
    if (!adminSecret) return;
    setDownloading(true);
    try {
      const res = await fetch("/api/physical-masterclass/admin/registrations?format=csv", {
        headers: { "x-admin-secret": adminSecret },
      });
      if (!res.ok) {
        alert("Could not export CSV. Please refresh and try again.");
        return;
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `physical-masterclass-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  const handleSendVenue = async (testOnly: boolean) => {
    setVenueResult(null);
    if (!venueName.trim() || !venueAddress.trim()) {
      setVenueResult({
        type: "error",
        message: "Please enter both the Venue Name and Full Address.",
      });
      return;
    }

    if (!testOnly) {
      const label = EMAIL_MODE_LABELS[emailType].confirm;
      const confirmed = window.confirm(
        `Send the ${label} email to ALL ${registrations.length} registered participant(s) now?`
      );
      if (!confirmed) return;
    }

    setSendingVenue(true);
    try {
      const res = await fetch("/api/physical-masterclass/admin/send-venue", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": adminSecret,
        },
        body: JSON.stringify({
          venueName: venueName.trim(),
          venueAddress: venueAddress.trim(),
          mapsLink: mapsLink.trim(),
          extraNote: extraNote.trim(),
          emailType,
          testOnly,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setVenueResult({
          type: "error",
          message: data.error || "Failed to send email.",
        });
        return;
      }

      const emailLabel = EMAIL_MODE_LABELS[emailType].tab;
      if (testOnly) {
        setVenueResult({
          type: "success",
          message: `Test ${emailLabel.toLowerCase()} email sent to ${data.recipient}. Check your inbox to preview it!`,
        });
      } else {
        setVenueResult({
          type: "success",
          message: `${emailLabel} email sent to ${data.sent} of ${data.total} registered participants${
            data.failed > 0 ? ` (${data.failed} failed)` : ""
          }.`,
        });
      }
    } catch {
      setVenueResult({
        type: "error",
        message: "Network error while sending venue emails.",
      });
    } finally {
      setSendingVenue(false);
    }
  };

  const filtered = registrations.filter((r) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      r.fullName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.toLowerCase().includes(q) ||
      r.registrationId.toLowerCase().includes(q)
    );
  });

  // Passcode Gate
  if (!adminSecret) {
    return (
      <div className="min-h-screen bg-[#04241e] text-white flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md border border-white/15 bg-[#031a15] p-8">
          <div className="w-12 h-12 bg-[#c4f849] text-[#04241e] flex items-center justify-center mb-6">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl uppercase tracking-wide text-white">
            PHYSICAL MASTERCLASS ADMIN
          </h1>
          <p className="mt-2 text-xs text-white/65 leading-relaxed">
            Enter your admin passcode (<code className="text-[#c4f849]">ADMIN_SECRET</code>) to view registrations, export to Excel, and email the venue to all participants.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-2">
                Admin Passcode
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  setAuthError("");
                }}
                placeholder="Enter admin passcode"
                className="w-full bg-[#04241e] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849]"
              />
            </div>

            {authError && (
              <div className="bg-red-500/10 border border-red-400/40 text-red-200 text-xs px-4 py-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest py-3.5 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Checking...
                </>
              ) : (
                "Unlock Dashboard"
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10">
            <Link
              href="/physical-masterclass"
              className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-[#c4f849] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to /physical-masterclass
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#04241e] text-white py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/15">
          <div>
            <Link
              href="/physical-masterclass"
              className="inline-flex items-center gap-1.5 text-xs text-[#c4f849] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> View Landing Page
            </Link>
            <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-white">
              PHYSICAL MASTERCLASS — ADMIN
            </h1>
            <p className="text-xs text-white/60 mt-1">
              Manage registered participants, export Excel sheet, and broadcast venue details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fetchRegistrations(adminSecret)}
              disabled={loading}
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#c4f849] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>

            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={downloading || registrations.length === 0}
              className="inline-flex items-center gap-2 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] text-xs font-black uppercase tracking-wider px-5 py-2.5 transition-colors disabled:opacity-50"
            >
              {downloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              Export Excel (.csv)
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-white/15 hover:border-red-400 hover:text-red-300 text-white/70 text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock
            </button>
          </div>
        </div>

        {/* Stat Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border border-white/15 bg-[#031a15] p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
              Total Registered
            </p>
            <p className="font-display text-4xl text-[#c4f849] mt-1 flex items-center gap-2">
              <Users className="w-7 h-7" /> {registrations.length}
            </p>
          </div>
          <div className="border border-white/15 bg-[#031a15] p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
              Event Schedule
            </p>
            <p className="font-display text-2xl text-white mt-2">
              SAT. 5TH DEC, 2026 • 8AM WAT
            </p>
          </div>
          <div className="border border-white/15 bg-[#031a15] p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
              Location
            </p>
            <p className="font-display text-2xl text-white mt-2">LAGOS, NIGERIA</p>
          </div>
        </div>

        {/* Broadcast Email Section */}
        <div className="border border-[#c4f849]/35 bg-[#031a15] overflow-hidden">
          <div className="bg-[#c4f849] text-[#04241e] px-6 py-3 flex items-center justify-between">
            <span className="font-display text-xl uppercase tracking-wider flex items-center gap-2">
              <Mail className="w-5 h-5" /> {EMAIL_MODE_LABELS[emailType].tab}
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest">
              {registrations.length} RECIPIENT{registrations.length === 1 ? "" : "S"}
            </span>
          </div>

          <div className="p-6 space-y-4">
            {/* Email Mode Selector */}
            <div className="flex flex-wrap gap-2">
              {(["tonight", "morning", "venue"] as AdminEmailMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setEmailType(mode);
                    setVenueResult(null);
                  }}
                  className={`px-4 py-2 text-xs font-black uppercase tracking-wider border transition-colors ${
                    emailType === mode
                      ? "bg-[#c4f849] text-[#04241e] border-[#c4f849]"
                      : "bg-[#04241e] text-white/70 border-white/15 hover:border-white/40"
                  }`}
                >
                  {EMAIL_MODE_LABELS[mode].tab}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-1.5">
                  Venue Name *
                </label>
                <input
                  type="text"
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  placeholder="e.g. The Pistis Conference Centre"
                  className="w-full bg-[#04241e] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-1.5">
                  Google Maps Link <span className="text-white/35 normal-case">(optional)</span>
                </label>
                <input
                  type="url"
                  value={mapsLink}
                  onChange={(e) => setMapsLink(e.target.value)}
                  placeholder="https://maps.google.com/..."
                  className="w-full bg-[#04241e] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-1.5">
                Full Venue Address *
              </label>
              <input
                type="text"
                value={venueAddress}
                onChange={(e) => setVenueAddress(e.target.value)}
                placeholder="Enter full street address & nearest landmark in Lagos"
                className="w-full bg-[#04241e] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-white/60 mb-1.5">
                Additional Instructions <span className="text-white/35 normal-case">(optional)</span>
              </label>
              <textarea
                rows={3}
                value={extraNote}
                onChange={(e) => setExtraNote(e.target.value)}
                placeholder="e.g. Doors open at 7:30 AM. Parking is available on-site..."
                className="w-full bg-[#04241e] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4f849] resize-none"
              />
            </div>

            {venueResult && (
              <div
                className={`text-xs px-4 py-3 border flex items-center gap-2 ${
                  venueResult.type === "success"
                    ? "bg-[#18b86a]/15 border-[#18b86a]/50 text-[#c4f849]"
                    : "bg-red-500/10 border-red-400/40 text-red-200"
                }`}
              >
                {venueResult.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{venueResult.message}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                disabled={sendingVenue}
                onClick={() => handleSendVenue(true)}
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#c4f849] hover:text-[#c4f849] text-white font-bold text-xs uppercase tracking-widest px-5 py-3 transition-colors disabled:opacity-50"
              >
                Send Test to Me First
              </button>

              <button
                type="button"
                disabled={sendingVenue || registrations.length === 0}
                onClick={() => handleSendVenue(false)}
                className="inline-flex items-center gap-2 bg-[#c4f849] hover:bg-[#d5ff6b] text-[#04241e] font-black text-xs uppercase tracking-widest px-6 py-3 transition-colors disabled:opacity-50"
              >
                {sendingVenue ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" /> {EMAIL_MODE_LABELS[emailType].button} ({registrations.length})
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Registered Participants Table */}
        <div className="border border-white/15 bg-[#031a15]">
          <div className="p-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl uppercase tracking-wide text-white">
              REGISTERED PARTICIPANTS ({filtered.length})
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone..."
                className="w-full bg-[#04241e] border border-white/15 pl-10 pr-4 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#c4f849]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#04241e] text-white/55 uppercase tracking-wider text-[10px] border-b border-white/10">
                <tr>
                  <th className="py-3.5 px-4">Reg ID</th>
                  <th className="py-3.5 px-4">Full Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Phone / WhatsApp</th>
                  <th className="py-3.5 px-4">Expectations</th>
                  <th className="py-3.5 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-white/45">
                      {registrations.length === 0
                        ? "No registrations yet."
                        : "No participants match your search."}
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr key={r.registrationId} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-4 font-mono text-[#c4f849] whitespace-nowrap">
                        {r.registrationId}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-white whitespace-nowrap">
                        {r.fullName}
                      </td>
                      <td className="py-3.5 px-4 text-white/80 whitespace-nowrap">{r.email}</td>
                      <td className="py-3.5 px-4 text-white/80 whitespace-nowrap">{r.phone}</td>
                      <td className="py-3.5 px-4 text-white/65 max-w-xs truncate" title={r.expectations}>
                        {r.expectations || "—"}
                      </td>
                      <td className="py-3.5 px-4 text-white/55 whitespace-nowrap">
                        {r.createdAt
                          ? new Date(r.createdAt).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

