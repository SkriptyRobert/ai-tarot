import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Ban,
  Box,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Eye,
  HardDrive,
  Lightbulb,
  ListChecks,
  MemoryStick,
  RefreshCw,
  RotateCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { getArcanaNumeral, TarotArtwork } from './components/TarotArtwork';

const MOOD_STYLES = {
  CHILL: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    glow: 'from-emerald-500/20 via-amber-400/10 to-indigo-500/20',
    accent: '#34d399',
  },
  BLESSED: {
    badge: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    glow: 'from-sky-500/20 via-amber-400/10 to-indigo-500/20',
    accent: '#38bdf8',
  },
  CAUTIOUS: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    glow: 'from-amber-500/20 via-orange-400/10 to-indigo-500/20',
    accent: '#fbbf24',
  },
  CHAOTIC: {
    badge: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    glow: 'from-rose-500/25 via-amber-500/10 to-purple-500/20',
    accent: '#fb7185',
  },
  CURSED: {
    badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
    glow: 'from-fuchsia-500/25 via-rose-500/10 to-indigo-500/20',
    accent: '#e879f9',
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is this experiment?',
    a: 'An autonomous AI self-care experiment. A local Qwen model running via omp wakes up once a day inside this Linux + K3s server, inspects its own health, decides what to fix or leave alone, and reflects on its existence through a daily Tarot reading.',
  },
  {
    q: 'How does the AI care for the server?',
    a: 'Instead of rigid cron scripts, Qwen acts as the server’s caretaker. It checks system vitals, kernel/SSH logs, and Kubernetes pods, performs safe maintenance when needed (like clearing dead pods or pruning logs), and deliberately skips unnecessary work on calm days.',
  },
  {
    q: 'What are its hard boundaries?',
    a: 'It lives strictly inside this single host. It is forbidden from rebooting or powering off the machine (reboot, poweroff, shutdown), and forbidden from connecting to or affecting any other server (ssh, scp, rsync).',
  },
  {
    q: 'What do the Tarot cards mean?',
    a: 'Each Major Arcana card maps real cluster telemetry to an archetype: The Hermit means quiet namespaces and idle CPUs, Wheel of Fortune means overnight pod restarts, and The Tower (especially reversed) warns of disk pressure or failing workloads.',
  },
  {
    q: 'Can visitors interact with the AI?',
    a: 'No. This dashboard is a read-only observation window. The agent lives in its own daily loop and reports its state to /api/reports, persisted in a single JSON file on a K3s PersistentVolumeClaim.',
  },
];

function getMoodStyle(mood) {
  const key = String(mood || 'CHILL').toUpperCase();
  return MOOD_STYLES[key] || MOOD_STYLES.CAUTIOUS;
}

export default function App() {
  const [reports, setReports] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [flipped, setFlipped] = useState(false);
  const [openFaq, setOpenFaq] = useState({ 0: true });

  async function fetchReports(isManual = false) {
    if (isManual) setRefreshing(true);
    else setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/reports');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const list = Array.isArray(data) ? data : [];
      setReports(list);
      if (list.length > 0) {
        setSelectedId((prev) => (prev && list.some((r) => r.id === prev) ? prev : list[0].id));
      } else {
        setSelectedId(null);
      }
    } catch (err) {
      setError(`Failed to consult the oracle (${err.message}).`);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchReports();
  }, []);

  const activeReport = reports.find((r) => r.id === selectedId) || reports[0] || null;
  const moodStyle = getMoodStyle(activeReport?.mood);

  function toggleFaq(idx) {
    setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-amber-500/15 bg-[#090a14]/85 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-tarot text-lg sm:text-xl font-bold tracking-wider text-amber-100">
                K3s Daily Tarot Oracle
              </h1>
              <p className="font-mono-tech text-xs text-slate-400">
                Autonomous AI Self-Care Experiment ·{' '}
                <span className="text-amber-300/90">omp + Local Qwen</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/25 font-mono-tech text-xs text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Caretaker Active</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 font-mono-tech text-xs text-slate-300">
              <span>
                {reports.length} {reports.length === 1 ? 'day' : 'days'} logged
              </span>
            </div>
            <button
              onClick={() => fetchReports(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-mono-tech transition cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 px-4 py-3 text-sm text-rose-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={() => fetchReports(true)}
              className="text-xs font-mono-tech underline hover:text-white cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-4 text-slate-400">
            <Sparkles className="w-8 h-8 text-amber-300 animate-spin" />
            <p className="font-tarot tracking-widest uppercase text-sm text-amber-200/80">
              Shuffling the Kube-Arcana...
            </p>
          </div>
        ) : !activeReport ? (
          <div className="rounded-2xl border border-amber-500/20 bg-[#0c0d1a]/80 p-8 sm:p-12 text-center space-y-4">
            <Sparkles className="w-10 h-10 text-amber-300 mx-auto" />
            <h2 className="font-tarot text-2xl text-amber-100">The Altar is Empty</h2>
            <p className="text-slate-400 max-w-lg mx-auto text-sm">
              No daily Tarot readings have been recorded yet. Send your first reading with an HTTP{' '}
              <code className="font-mono-tech text-amber-300">POST /api/reports</code> from your{' '}
              <code className="font-mono-tech text-amber-300">omp</code> + Qwen agent.
            </p>
            <pre className="text-left max-w-xl mx-auto mt-4 p-4 rounded-xl bg-black/50 border border-slate-800 font-mono-tech text-xs text-slate-300 overflow-x-auto">
{`curl -X POST http://localhost:3000/api/reports \\
  -H "Content-Type: application/json" \\
  -d '{"card_name":"The Hermit","mood":"CHILL","funny_reading":"Pods are sleeping."}'`}
            </pre>
          </div>
        ) : (
          <>
            {/* Featured Reading */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Interactive Tarot Card */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-[320px] perspective-1000">
                  <div
                    className={`absolute -inset-4 rounded-3xl bg-gradient-to-br ${moodStyle.glow} blur-2xl animate-aura pointer-events-none`}
                  />

                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    aria-label="Flip tarot card"
                    className="relative w-full aspect-[5/8] cursor-pointer text-left focus:outline-none group"
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
                        flipped ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Front Face */}
                      <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-b from-[#131528] via-[#0b0c18] to-[#080912] border-2 border-amber-400/50 p-3.5 shadow-[0_20px_60px_rgba(0,0,0,0.75)] flex flex-col justify-between">
                        <div className="flex-1 rounded-xl border border-amber-400/25 p-4 flex flex-col justify-between relative overflow-hidden">
                          <div className="flex items-center justify-between text-xs font-tarot tracking-[0.2em] text-amber-300/90">
                            <span>{getArcanaNumeral(activeReport.card_name)}</span>
                            <span className="font-mono-tech text-[10px] text-slate-400">
                              {activeReport.date}
                            </span>
                          </div>

                          <div className="my-auto py-2 animate-float-slow">
                            <TarotArtwork
                              cardName={activeReport.card_name}
                              accentColor={moodStyle.accent}
                              reversed={Boolean(activeReport.reversed)}
                            />
                          </div>

                          <div className="text-center border-t border-amber-400/20 pt-3">
                            <div className="font-tarot text-lg sm:text-xl font-bold tracking-wider text-amber-100 uppercase">
                              {activeReport.card_name}
                              {activeReport.reversed && (
                                <span className="ml-2 align-middle text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-400/30">
                                  REVERSED
                                </span>
                              )}
                            </div>
                            <div className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-mono-tech text-slate-400 group-hover:text-amber-200 transition">
                              <RotateCw className="w-3 h-3" />
                              Click card to inspect seal
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Back Face */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-b from-[#111326] to-[#070811] border-2 border-amber-400/50 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.75)] flex flex-col">
                        <div className="flex-1 rounded-xl border border-amber-400/25 p-5 flex flex-col items-center justify-center text-center gap-4">
                          <Terminal className="w-8 h-8 text-amber-300" />
                          <div className="font-tarot text-sm tracking-[0.2em] uppercase text-amber-200">
                            K3s Oracle Seal
                          </div>
                          <p className="font-mono-tech text-xs text-slate-300 leading-relaxed">
                            ID: {activeReport.id}
                            <br />
                            Mood: {activeReport.mood}
                            <br />
                            Pods: {activeReport.server_stats?.k3s_pods_ok || 'N/A'}
                            <br />
                            Actions: {activeReport.actions_taken?.length || 0}
                            <br />
                            Incidents: {activeReport.incidents?.length || 0}
                          </p>
                          <span className="text-[11px] font-mono-tech text-amber-300/80 flex items-center gap-1.5">
                            <RotateCw className="w-3 h-3" />
                            Click to turn back
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Right: Prophecy & Cluster Vitals */}
              <div className="lg:col-span-7 space-y-6">
                <div className="rounded-2xl border border-amber-500/20 bg-[#0d0e1c]/90 backdrop-blur-sm p-6 sm:p-8 shadow-xl space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs uppercase tracking-widest text-amber-300/80">
                      Daily Self-Care Log · {activeReport.date}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono-tech font-semibold border ${moodStyle.badge}`}
                    >
                      MOOD: {activeReport.mood}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-tarot text-3xl sm:text-4xl font-bold text-amber-50 tracking-wide">
                      {activeReport.card_name}
                    </h2>
                    {activeReport.card_subtitle && (
                      <p className="font-mono-tech text-sm text-amber-200/80">
                        {activeReport.card_subtitle}
                      </p>
                    )}
                  </div>

                  <blockquote className="relative rounded-xl bg-black/35 border border-amber-400/20 p-5 text-slate-200 leading-relaxed text-base sm:text-[17px]">
                    <span className="font-tarot text-3xl text-amber-400/40 absolute top-2 left-3 select-none">
                      “
                    </span>
                    <p className="pl-5 pr-2">{activeReport.funny_reading}</p>
                  </blockquote>

                  <div className="space-y-3">
                    <h3 className="font-mono-tech text-xs uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-amber-300" />
                      Node &amp; K3s Vitals
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <StatTile icon={Clock} label="Uptime" value={activeReport.server_stats?.uptime} />
                      <StatTile icon={Cpu} label="CPU Load" value={activeReport.server_stats?.cpu_load} />
                      <StatTile icon={MemoryStick} label="RAM Used" value={activeReport.server_stats?.ram_used} />
                      <StatTile icon={HardDrive} label="Disk Used" value={activeReport.server_stats?.disk_used} />
                      <StatTile
                        icon={Box}
                        label="K3s Pods OK"
                        value={activeReport.server_stats?.k3s_pods_ok}
                        highlight
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                    <h3 className="font-mono-tech text-xs uppercase tracking-widest text-slate-400">
                      Cluster Omens &amp; Incidents
                    </h3>
                    {activeReport.incidents && activeReport.incidents.length > 0 ? (
                      <ul className="space-y-2">
                        {activeReport.incidents.map((incident, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-lg bg-rose-950/30 border border-rose-500/25 px-3.5 py-2.5 text-sm text-rose-200"
                          >
                            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <span>{incident}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex items-center gap-2.5 rounded-lg bg-emerald-950/25 border border-emerald-500/20 px-3.5 py-2.5 text-sm text-emerald-300">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>No dark omens detected across any namespace.</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Prediction, Tip of the Day & What I Did (inspired by posledniping.cz) */}
            {(activeReport.prediction ||
              activeReport.daily_advice ||
              (activeReport.actions_taken && activeReport.actions_taken.length > 0)) && (
              <section className="rounded-2xl border border-amber-500/15 bg-[#0a0b16]/90 p-6 sm:p-8 shadow-xl space-y-6">
                {activeReport.prediction && (
                  <div className="space-y-2.5">
                    <h3 className="font-tarot text-lg font-bold tracking-wide text-amber-100 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-amber-300" />
                      Prediction
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-[15px]">
                      {activeReport.prediction}
                    </p>
                  </div>
                )}

                {activeReport.daily_advice && (
                  <div className="rounded-xl border border-slate-800 bg-black/40 p-5 space-y-1.5">
                    <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
                      Tip of the Day
                    </div>
                    <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                      {activeReport.daily_advice}
                    </p>
                  </div>
                )}

                {activeReport.actions_taken && activeReport.actions_taken.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-tarot text-lg font-bold tracking-wide text-amber-100 flex items-center gap-2">
                      <ListChecks className="w-4 h-4 text-emerald-400" />
                      What I Did
                    </h3>
                    <ul className="space-y-2">
                      {activeReport.actions_taken.map((action, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 rounded-lg bg-[#062413]/85 border border-emerald-800/50 px-4 py-2.5 text-sm text-emerald-200"
                        >
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Archive Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-tarot text-lg tracking-wider text-amber-100">
                  Archive of Past Divinations
                </h3>
                <span className="font-mono-tech text-xs text-slate-400">Newest first</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {reports.map((item) => {
                  const isSelected = item.id === activeReport.id;
                  const itemMood = getMoodStyle(item.mood);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setFlipped(false);
                      }}
                      className={`text-left rounded-xl p-4 border transition cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400/60 shadow-[0_0_24px_rgba(245,158,11,0.12)]'
                          : 'bg-[#0d0e1c]/70 border-slate-800/90 hover:border-amber-400/35 hover:bg-[#121428]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-tech text-xs text-slate-400">{item.date}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tech border ${itemMood.badge}`}
                        >
                          {item.mood}
                        </span>
                      </div>
                      <div className="font-tarot text-base font-bold text-amber-100">
                        {item.card_name}
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {item.card_subtitle || item.funny_reading}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-800/70 flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
                        <span>Pods: {item.server_stats?.k3s_pods_ok || '—'}</span>
                        <span>CPU: {item.server_stats?.cpu_load || '—'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* AI Caretaker Scope & Hard Boundaries */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono-tech text-sm font-semibold text-emerald-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span>$ AI Caretaker Scope &amp; Boundaries</span>
            </h3>
            <span className="font-mono-tech text-xs text-slate-500">
              Autonomous inside this host · Zero external reach
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-800 bg-[#090a14]/90 p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-300">
                <Eye className="w-4 h-4" />
                <span>Observe &amp; Read Logs</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Inspects CPU, RAM, swap (<code className="text-slate-300">vmstat</code>), disk space,{' '}
                <code className="text-slate-300">systemd</code> units, kernel/OOM logs, SSH bot traffic, and K3s pods, events &amp; TLS certs.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#090a14]/90 p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Wrench className="w-4 h-4" />
                <span>Decide &amp; Self-Care</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Autonomously decides whether to vacuum logs, prune unused container images, clear dead job pods, bounce stuck non-critical units, or deliberately do nothing.
              </p>
            </div>

            <div className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-rose-300">
                <Ban className="w-4 h-4" />
                <span>Hard Boundaries</span>
              </div>
              <p className="text-xs text-rose-200/80 leading-relaxed">
                Strictly forbidden from <code className="text-rose-200">reboot</code> /{' '}
                <code className="text-rose-200">poweroff</code>, leaving the host via{' '}
                <code className="text-rose-200">ssh</code> / <code className="text-rose-200">scp</code>, or deleting namespaces, PVCs, and its own report history.
              </p>
            </div>
          </div>
        </section>

        {/* $ FAQ Terminal Accordion (inspired by posledniping.cz) */}
        <section className="rounded-2xl border border-slate-800/90 bg-[#080912]/90 p-6 sm:p-8 space-y-4">
          <h3 className="font-mono-tech text-sm font-semibold text-emerald-400">
            $ FAQ
          </h3>
          <div className="divide-y divide-slate-800/70">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = Boolean(openFaq[idx]);
              return (
                <div key={item.q} className="py-3 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center gap-2 text-left font-mono-tech text-sm text-slate-200 hover:text-amber-200 transition cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="text-slate-500">&gt;</span>
                    <span>{item.q}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 pl-7 text-sm text-slate-400 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900 py-5 text-center font-mono-tech text-xs text-slate-500">
        K3s Daily Tarot Oracle · Autonomous AI Self-Care Experiment · Persistent JSON Store
      </footer>
    </div>
  );
}

function StatTile({ icon: Icon, label, value, highlight = false }) {
  return (
    <div
      className={`rounded-xl border px-3.5 py-3 ${
        highlight
          ? 'bg-amber-500/10 border-amber-400/30'
          : 'bg-slate-900/60 border-slate-800/90'
      }`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-slate-400">
        <Icon className={`w-3.5 h-3.5 ${highlight ? 'text-amber-300' : 'text-slate-400'}`} />
        <span>{label}</span>
      </div>
      <div className="mt-1 font-mono-tech text-base font-semibold text-slate-100">
        {value || '—'}
      </div>
    </div>
  );
}
