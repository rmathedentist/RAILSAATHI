import { useEffect, useMemo, useState } from 'react';
import {
  TrainFront,
  Ticket,
  MapPin,
  Footprints,
  Bell,
  BellRing,
  Volume2,
  CheckCircle2,
  Circle,
  Languages,
  Trash2,
  Sparkles,
  Navigation,
  ListChecks,
  X,
} from 'lucide-react';
import { TRANSLATIONS, type Lang, LANGS } from '@/translations';
import { useChime } from '@/useChime';

type TicketData = {
  pnr: string;
  trainNumber: string;
  trainName: string;
  coach: string;
  berth: string;
  boarding: string;
  destination: string;
};

const SAMPLE_TICKET: TicketData = {
  pnr: '4521890341',
  trainNumber: '12617',
  trainName: 'Mangala Lakshadweep Express',
  coach: 'B3',
  berth: '42 Lower',
  boarding: 'Shoranur Jn',
  destination: 'Ernakulam Jn',
};

const EMPTY_TICKET: TicketData = {
  pnr: '',
  trainNumber: '',
  trainName: '',
  coach: '',
  berth: '',
  boarding: '',
  destination: '',
};

function App() {
  const [lang, setLang] = useState<Lang>('en');
  const t = TRANSLATIONS[lang];
  const [ticket, setTicket] = useState<TicketData>(EMPTY_TICKET);
  const [committed, setCommitted] = useState<TicketData | null>(null);
  const [alarmOn, setAlarmOn] = useState(false);
  const [alarmActive, setAlarmActive] = useState(false);
  const [checklist, setChecklist] = useState<boolean[]>([false, false, false, false, false]);
  const playChime = useChime();

  const isHindiFont = lang === 'hi' || lang === 'ml' || lang === 'ta';

  const handleShowGuide = () => {
    setCommitted({ ...ticket });
    setChecklist([false, false, false, false, false]);
    setTimeout(() => {
      document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleClear = () => {
    setTicket(EMPTY_TICKET);
    setCommitted(null);
    setChecklist([false, false, false, false, false]);
  };

  const triggerAlarm = () => {
    setAlarmActive(true);
    playChime();
  };

  const coachLetter = (committed?.coach || '').toUpperCase();
  const totalCoaches = 14;
  const coachIndex = useMemo(() => {
    if (!coachLetter) return -1;
    // Pseudo-deterministic placement from coach letter for visual map.
    const code = coachLetter.charCodeAt(0) - 64; // A=1
    const num = parseInt(coachLetter.replace(/[^0-9]/g, ''), 10) || 1;
    const pos = 1 + ((code * 2 + num) % (totalCoaches - 2));
    return pos;
  }, [coachLetter]);

  const checklistDone = checklist.filter(Boolean).length;

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-900"
      style={{ fontFamily: isHindiFont ? "'Noto Sans', system-ui, sans-serif" : "system-ui, sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[#0b3d91] to-[#0a2d6e] text-white shadow-lg">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#f97316] shadow-md">
                <TrainFront className="h-6 w-6 text-white" />
              </div>
              <div className="leading-tight">
                <h1 className="text-xl font-bold tracking-tight">{t.appName}</h1>
                <p className="text-[11px] text-blue-100/80 sm:text-xs">{t.appTagline}</p>
              </div>
            </div>
            <LanguageSwitcher lang={lang} setLang={setLang} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        {/* Feature 2: Ticket Scanner / Input */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#0b3d91]">
              <Ticket className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{t.scannerTitle}</h2>
              <p className="text-sm text-slate-500">{t.scannerSubtitle}</p>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <button
              onClick={() => setTicket(SAMPLE_TICKET)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#f97316] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ea580c] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              {t.loadSample}
            </button>
            <button
              onClick={handleClear}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 active:scale-[0.98]"
            >
              <Trash2 className="h-4 w-4" />
              {t.clear}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label={t.pnr} value={ticket.pnr} onChange={(v) => setTicket({ ...ticket, pnr: v })} placeholder="4521890341" />
            <Field label={t.trainNumber} value={ticket.trainNumber} onChange={(v) => setTicket({ ...ticket, trainNumber: v })} placeholder={t.enterTrain} />
            <Field label={t.trainName} value={ticket.trainName} onChange={(v) => setTicket({ ...ticket, trainName: v })} placeholder="Mangala Lakshadweep Express" />
            <Field label={t.coach} value={ticket.coach} onChange={(v) => setTicket({ ...ticket, coach: v })} placeholder={t.enterCoach} />
            <Field label={t.berth} value={ticket.berth} onChange={(v) => setTicket({ ...ticket, berth: v })} placeholder="42 Lower" />
            <Field label={t.boarding} value={ticket.boarding} onChange={(v) => setTicket({ ...ticket, boarding: v })} placeholder={t.enterStation} />
            <Field label={t.destination} value={ticket.destination} onChange={(v) => setTicket({ ...ticket, destination: v })} placeholder="Ernakulam Jn" full />
          </div>

          <button
            onClick={handleShowGuide}
            disabled={!ticket.trainNumber && !ticket.coach && !ticket.boarding}
            className="mt-4 w-full rounded-xl bg-[#0b3d91] px-4 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#0a2d6e] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span className="inline-flex items-center justify-center gap-2">
              <Navigation className="h-5 w-5" />
              {committed ? t.updateGuide : t.getGuide}
            </span>
          </button>
        </section>

        {/* Feature 3: Step-by-Step Guide */}
        {committed && (
          <section id="guide" className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#0b3d91]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{t.guideTitle}</h2>
                  <p className="text-sm text-slate-500">{t.guideSubtitle}</p>
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-3">
                <StepCard
                  num={1}
                  icon={<Footprints className="h-5 w-5" />}
                  title={`${t.stepPlatform} — ${t.platformNum}`}
                  desc={t.stepPlatformDesc}
                >
                  <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#0b3d91] px-4 py-2 text-white">
                    <span className="text-xs font-medium uppercase tracking-wide text-blue-200">{t.platform}</span>
                    <span className="text-2xl font-extrabold leading-none">2</span>
                  </div>
                </StepCard>

                <StepCard
                  num={2}
                  icon={<TrainFront className="h-5 w-5" />}
                  title={`${t.stepCoach} — ${committed.coach || '—'}`}
                  desc={t.stepCoachDesc}
                >
                  <CoachMap
                    coachLetter={coachLetter}
                    total={totalCoaches}
                    index={coachIndex}
                    labels={t}
                  />
                </StepCard>

                <StepCard
                  num={3}
                  icon={<CheckCircle2 className="h-5 w-5" />}
                  title={t.stepBoarding}
                  desc={t.stepBoardingDesc}
                >
                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <InfoPill label={t.coach} value={committed.coach || '—'} />
                    <InfoPill label={t.berth} value={committed.berth || '—'} />
                    <InfoPill label={t.boarding} value={committed.boarding || '—'} />
                    <InfoPill label={t.destination} value={committed.destination || '—'} />
                  </div>
                </StepCard>
              </div>
            </div>

            {/* Checklist */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-3 flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange-50 text-[#f97316]">
                  <ListChecks className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-slate-900">{t.checklistTitle}</h2>
                  <p className="text-sm text-slate-500">{t.checklistSubtitle}</p>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                  {checklistDone}/5 {t.checklistProgress}
                </span>
              </div>

              <div className="space-y-1.5">
                {[t.checklistItem1, t.checklistItem2, t.checklistItem3, t.checklistItem4, t.checklistItem5].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setChecklist((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left transition hover:border-[#0b3d91]/40 hover:bg-blue-50/40 active:scale-[0.99]"
                  >
                    {checklist[i] ? (
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-green-600" />
                    ) : (
                      <Circle className="h-6 w-6 shrink-0 text-slate-300" />
                    )}
                    <span className={`text-[15px] font-medium ${checklist[i] ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                      {item}
                    </span>
                  </button>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0b3d91] to-[#f97316] transition-all duration-300"
                  style={{ width: `${(checklistDone / 5) * 100}%` }}
                />
              </div>
            </div>
          </section>
        )}

        {/* Feature 4: Pre-Arrival Alarm */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-start gap-3">
            <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${alarmOn ? 'bg-orange-100 text-[#ea580c]' : 'bg-slate-100 text-slate-500'}`}>
              {alarmOn ? <BellRing className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900">{t.alarmTitle}</h2>
              <p className="text-sm text-slate-500">{t.alarmSubtitle}</p>
            </div>
          </div>

          {/* Toggle */}
          <button
            onClick={() => setAlarmOn((v) => !v)}
            role="switch"
            aria-checked={alarmOn}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 transition hover:bg-slate-100 active:scale-[0.99]"
          >
            <span className="flex items-center gap-2.5">
              {alarmOn ? <BellRing className="h-5 w-5 text-[#ea580c]" /> : <Bell className="h-5 w-5 text-slate-400" />}
              <span className="text-[15px] font-bold text-slate-800">{t.wakeToggle}</span>
            </span>
            <span
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                alarmOn ? 'bg-[#f97316]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                  alarmOn ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </span>
          </button>

          {/* Status + triggers */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className={`rounded-lg px-3 py-2.5 text-center text-sm font-bold ${alarmOn ? 'bg-orange-50 text-[#ea580c]' : 'bg-slate-50 text-slate-400'}`}>
              {alarmOn ? t.wakeOn : t.wakeOff}
            </div>
            <div className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2.5 text-center text-sm font-semibold text-[#0b3d91]">
              <Clock className="h-4 w-4" /> {t.minsBefore}
            </div>
            <div className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2.5 text-center text-sm font-semibold text-[#0b3d91]">
              <MapPin className="h-4 w-4" /> {t.kmBefore}
            </div>
          </div>

          <button
            onClick={triggerAlarm}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#f97316] px-4 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#ea580c] active:scale-[0.99]"
          >
            <Volume2 className="h-5 w-5" />
            {t.testAlarm}
          </button>
        </section>

        <footer className="pt-2 text-center text-xs text-slate-400">
          {t.poweredBy}
        </footer>
      </main>

      {/* Full-screen alarm banner */}
      {alarmActive && <AlarmBanner t={t} onClose={() => setAlarmActive(false)} />}
    </div>
  );
}

/* ---------- Sub-components ---------- */

function LanguageSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const current = LANGS.find((l) => l.code === lang)!;

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [open]);

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25 active:scale-[0.97]"
      >
        <Languages className="h-4 w-4" />
        <span className="hidden xs:inline">{current.native}</span>
        <span className="xs:hidden">{current.code.toUpperCase()}</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition hover:bg-slate-50 ${
                l.code === lang ? 'font-bold text-[#0b3d91]' : 'text-slate-700'
              }`}
            >
              <span>{l.native}</span>
              {l.code === lang && <CheckCircle2 className="h-4 w-4 text-[#0b3d91]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  full,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#0b3d91] focus:ring-2 focus:ring-[#0b3d91]/20"
      />
    </label>
  );
}

function StepCard({
  num,
  icon,
  title,
  desc,
  children,
}: {
  num: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 sm:p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0b3d91] text-sm font-bold text-white">
          {num}
        </span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-[#0b3d91] shadow-sm">
          {icon}
        </span>
        <h3 className="text-[15px] font-bold text-slate-900">{title}</h3>
      </div>
      <p className="mt-2.5 pl-[44px] text-sm leading-relaxed text-slate-600">{desc}</p>
      {children}
    </div>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
      <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</div>
      <div className="text-sm font-bold text-slate-800">{value}</div>
    </div>
  );
}

function CoachMap({
  coachLetter,
  total,
  index,
  labels,
}: {
  coachLetter: string;
  total: number;
  index: number;
  labels: typeof TRANSLATIONS['en'];
}) {
  const coaches = Array.from({ length: total }, (_, i) => i + 1);
  const targetIndex = coachLetter && index >= 0 ? index : -1;
  const bridgePos = Math.floor(total / 2); // foot overbridge near middle
  const coachRelative =
    targetIndex < 0
      ? labels.nearMiddle
      : targetIndex < total / 3
      ? labels.nearFront
      : targetIndex > (total * 2) / 3
      ? labels.nearRear
      : labels.nearMiddle;

  return (
    <div className="mt-3">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500">{labels.trainMap}</span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-[#f97316]" />{labels.legendEngine}</span>
          <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-green-500" />{labels.legendYourCoach}</span>
          <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-sm bg-slate-300" />{labels.legendOtherCoach}</span>
        </div>
      </div>

      <div className="relative overflow-x-auto rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex items-stretch gap-1">
          {coaches.map((c) => {
            const isTarget = c === targetIndex;
            const isEngine = c === 1;
            return (
              <div
                key={c}
                className={`relative flex h-16 w-9 shrink-0 flex-col items-center justify-center rounded-md text-[10px] font-bold transition ${
                  isEngine
                    ? 'bg-[#f97316] text-white'
                    : isTarget
                    ? 'bg-green-500 text-white ring-2 ring-green-700 ring-offset-1'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {isEngine ? (
                  <TrainFront className="h-4 w-4" />
                ) : isTarget ? (
                  <span className="text-[11px]">{coachLetter}</span>
                ) : (
                  <span className="text-[9px]">S{c}</span>
                )}
                {isTarget && (
                  <span className="absolute -top-1.5 whitespace-nowrap rounded bg-green-700 px-1 text-[8px] text-white">
                    ★
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Foot overbridge marker */}
        <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <Footprints className="h-3.5 w-3.5" />
          {labels.footbridge} ↓
        </div>
        <div className="relative h-1.5 w-full bg-slate-200">
          <div
            className="absolute -top-1 h-3.5 w-1 -translate-x-1/2 rounded bg-[#0b3d91]"
            style={{ left: `${(bridgePos / (total - 1)) * 100}%` }}
          />
        </div>
      </div>

      <p className="mt-2.5 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-800">
        {labels.coachPosition}: <strong>{coachLetter || '—'}</strong> — {coachRelative}
      </p>
    </div>
  );
}

function AlarmBanner({ t, onClose }: { t: typeof TRANSLATIONS['en']; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-lg animate-[pop_0.25s_ease-out] rounded-3xl border-4 border-[#f97316] bg-white p-6 text-center shadow-2xl">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-orange-100">
          <BellRing className="h-9 w-9 text-[#ea580c]" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#0b3d91] sm:text-3xl">{t.alarmBanner}</h2>
        <p className="mt-2 text-base font-semibold text-slate-700">{t.alarmBannerSub}</p>
        <div className="mt-4 rounded-xl bg-[#0b3d91] py-3 text-xl font-bold text-white">
          {t.arrived}
        </div>
        <button
          onClick={onClose}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-5 py-2.5 text-base font-bold text-white transition hover:bg-slate-900 active:scale-[0.98]"
        >
          <X className="h-5 w-5" />
          {t.dismiss}
        </button>
      </div>
    </div>
  );
}

// small inline icon to avoid extra imports
function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export default App;
