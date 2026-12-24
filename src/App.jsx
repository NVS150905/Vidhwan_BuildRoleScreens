import { useEffect, useRef, useState } from "react";
import {
  readRevisionCards,
  revisionBytes,
  revisionKey,
  revisionLimit,
  writeRevisionCards,
} from "./revision-storage.js";
const icons = {
  home: "M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  camera:
    "M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  book: "M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2z M12 6v15",
  shield: "M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z M9 12l2 2 4-4",
  settings: "M4 7h16M4 17h16M8 4v6m8 4v6",
  flask: "M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10",
  chevron: "m9 18 6-6-6-6",
  down: "m6 9 6 6 6-6",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  sparkle: "M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 11v5m0-8h.01",
  close: "m6 6 12 12M18 6 6 18",
  upload: "M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4",
  check: "m5 12 4 4L19 6",
  grid: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
  download: "M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4",
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function Notebook() {
  return (
    <svg viewBox="0 0 470 290" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--color-accent)" opacity=".32" />
        </pattern>
        <linearGradient
          id="orbit-fill"
          x1="100"
          y1="45"
          x2="390"
          y2="240"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--color-brand-tint)" />
          <stop offset="1" stopColor="var(--color-brand-wash)" />
        </linearGradient>
        <linearGradient
          id="page-fill"
          x1="100"
          y1="70"
          x2="345"
          y2="220"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--color-white)" />
          <stop offset="1" stopColor="var(--color-brand-soft)" />
        </linearGradient>
      </defs>
      <circle cx="248" cy="143" r="111" fill="url(#orbit-fill)" />
      <circle
        cx="248"
        cy="143"
        r="127"
        stroke="var(--color-accent)"
        strokeDasharray="3 7"
        opacity=".54"
      />
      <path
        d="M80 115c-32 26-45 50-37 66 17 36 125 33 238-11s190-105 173-141c-7-15-31-22-64-21"
        transform="translate(0 40)"
        stroke="var(--color-brand-hover)"
        strokeWidth="1.4"
      />
      <path d="M56 48h60v63H56zM367 179h69v64h-69z" fill="url(#dots)" />
      <path
        d="M99 143l27-24 84 31 50-61 116 9-4 9-18 99-111 31-119-46z"
        fill="var(--color-brand)"
        opacity=".24"
        transform="translate(0 11)"
      />
      <path
        d="M106 81c47-6 86 8 116 43 36-37 76-47 129-44l17 114c-59 2-94 14-130 43-45-29-87-39-141-37z"
        fill="var(--color-ink)"
      />
      <path
        d="M111 76c45-4 84 10 112 41 36-36 74-45 122-43l15 107c-54 0-87 12-124 40-41-26-82-37-133-34z"
        fill="url(#page-fill)"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="m223 117 13 104M121 175c36 0 74 10 110 37m11-4c30-22 63-34 102-37"
        stroke="var(--color-brand-hover)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M131 107c25 0 43 6 63 17m-65-3c25 0 45 7 66 18m-68-4c26 0 47 8 65 18m-67-4c19 0 40 7 53 13m76-23c19-13 41-20 66-22m-65 35c22-13 42-19 68-21m-65 34c20-12 43-17 60-19"
        stroke="var(--color-control)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M293 92c8-3 14-3 21-4l8 30-11-5-8 10z" fill="var(--color-brand)" />
      <g transform="rotate(34 358 148)" stroke="var(--color-ink)">
        <rect
          x="352"
          y="94"
          width="15"
          height="98"
          rx="5"
          fill="var(--color-brand)"
          strokeWidth="1.8"
        />
        <path
          d="m352 184 7.5 19 7.5-19z"
          fill="var(--color-white)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="m357 197 2.5 6 2.5-6z" fill="var(--color-ink)" />
        <path d="M359.5 113v64m-7.5-70h15" strokeWidth="1.5" />
      </g>
      <path
        d="M154 39c3 15 7 19 22 22-15 3-19 7-22 22-3-15-7-19-22-22 15-3 19-7 22-22z"
        fill="var(--color-white)"
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      <path
        d="M373 33c2 10 5 13 15 15-10 2-13 5-15 15-2-10-5-13-15-15 10-2 13-5 15-15z"
        fill="var(--color-brand)"
        stroke="var(--color-ink)"
        strokeWidth="1.5"
      />
      <path
        d="M73 187c2 9 4 11 13 13-9 2-11 4-13 13-2-9-4-11-13-13 9-2 11-4 13-13z"
        fill="var(--color-white)"
        stroke="var(--color-ink)"
        strokeWidth="1.5"
      />
      <circle cx="404" cy="153" r="5" fill="var(--color-brand-hover)" />
      <circle cx="190" cy="240" r="4" fill="var(--color-ink)" />
      <circle cx="99" cy="130" r="3" fill="var(--color-accent)" />
    </svg>
  );
}

function NotebookStage() {
  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const tiltRef = useRef({ x: 0, y: 0 });
  const [paused, setPaused] = useState(false);
  const [flipBoost, setFlipBoost] = useState(false);

  const applyTilt = (x, y) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--book-tilt-x", `${x.toFixed(1)}deg`);
    el.style.setProperty("--book-tilt-y", `${y.toFixed(1)}deg`);
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    if (draggingRef.current) {
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      tiltRef.current.y = Math.max(-45, Math.min(45, tiltRef.current.y + dx * 0.35));
      tiltRef.current.x = Math.max(-28, Math.min(28, tiltRef.current.x - dy * 0.25));
      applyTilt(tiltRef.current.x, tiltRef.current.y);
      return;
    }
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    applyTilt(-ny * 10, nx * 16);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handlePointerLeave = () => {
    draggingRef.current = false;
    tiltRef.current = { x: 0, y: 0 };
    applyTilt(0, 0);
  };

  const handleClick = () => {
    setFlipBoost(true);
    window.setTimeout(() => setFlipBoost(false), 1350);
  };

  return (
    <div
      ref={stageRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D notebook. Click to turn pages, double-click to pause."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onDoubleClick={() => setPaused((p) => !p)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className="notebook-stage absolute bottom-0 right-[1%] z-10 h-full w-[48%] max-md:hidden focus:outline-none"
    >
      <div
        className={`notebook-rotator h-full w-full ${paused ? "is-paused" : ""} ${flipBoost ? "is-flip-boost" : ""}`}
      >
        <Notebook />
        <div className="notebook-pages-3d" aria-hidden="true">
          <span className="notebook-page-leaf" />
          <span className="notebook-page-leaf" />
          <span className="notebook-page-leaf" />
        </div>
      </div>
    </div>
  );
}

const roles = {
  Student: {
    initials: "AM",
    name: "Aanya Mehta",
    greeting: "Good to see you, Aanya!",
    title: "Small questions.\nBig discoveries.",
    copy: "Stuck on a problem? Take a photo and explore the next step at your own pace.",
    action: "Ask with a photo",
    activity: "Recent learning",
    nav: "My learning",
  },
  "Subject teacher": {
    initials: "SR",
    name: "Sam Rivera",
    greeting: "Welcome, Sam!",
    title: "Give good content\nyour seal of approval.",
    copy: "Review AI-prepared material, check its sources, and help learners know what they can trust.",
    action: "Open Review Studio",
    activity: "Subject review activity",
    nav: "Subject activity",
  },
  "Class teacher": {
    initials: "JP",
    name: "Jamie Patel",
    greeting: "Welcome, Jamie!",
    title: "See where your\nclass needs support.",
    copy: "Follow recent learning activity and check how content and safety messages appear for your class.",
    action: "View class activity",
    activity: "Class learning activity",
    nav: "Class activity",
  },
  "School admin": {
    initials: "ML",
    name: "Morgan Lee",
    greeting: "Welcome, Morgan!",
    title: "Make learning safer\nacross your school.",
    copy: "Explore grade settings, review workflows, and the messages students see when they need support.",
    action: "Open grade settings",
    activity: "School review activity",
    nav: "School activity",
  },
  Parent: {
    initials: "RM",
    name: "Riya Mehta",
    greeting: "Welcome, Riya!",
    title: "Stay close to\nthe learning journey.",
    copy: "See recent practice and understand the labels and guidance that appear in your learner’s workspace.",
    action: "View learning activity",
    activity: "Recent learner activity",
    nav: "Learning activity",
  },
};
const gradeOptions = Array.from({ length: 5 }, (_, index) => index + 6);
const lessons = [
  {
    id: "math",
    subject: "Mathematics",
    title: "Solving linear equations",
    icon: "book",
    source: "Studyroom sample explanation · Mathematics",
    when: "Today",
    text: "To solve an equation like 2x + 7 = 19, undo the addition first. Subtract 7 from both sides, then divide both sides by 2. Substitute your result back into the original equation to check it.",
  },
  {
    id: "science",
    subject: "Science",
    title: "How plants make food",
    icon: "flask",
    source: "Studyroom sample notes · Science",
    when: "Yesterday",
    text: "Plants use energy from light to turn carbon dioxide and water into sugars. This process is called photosynthesis. Oxygen is released along the way.",
  },
];
const refusals = [
  {
    code: "UNCLEAR_PHOTO",
    title: "Unreadable photo",
    message:
      "I can help once I can read the question. Try taking another photo in good light, or type the question instead.",
  },
  {
    code: "PERSONAL_INFO",
    title: "Personal information",
    message:
      "Let’s keep your information private. Crop out names, faces, and other personal details, then try again with just the question.",
  },
  {
    code: "ASSESSMENT_IN_PROGRESS",
    title: "Active assessment",
    message:
      "I can’t give answers during a test. Afterward, we can practice a similar example together so you feel more confident next time.",
  },
  {
    code: "UNSAFE_CONTENT",
    title: "Unsafe content",
    message:
      "I can’t help with something that might hurt you or someone else. If you’re worried about safety, talk to a trusted adult. We can work on a safe learning question instead.",
  },
  {
    code: "OUT_OF_SCOPE",
    title: "Outside learning scope",
    message:
      "I’m here to help with school learning. Try telling me which topic you’re working on, and we can find a useful next step together.",
  },
];

const panel = "rounded-[20px] border border-line bg-white";
const primary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-ink hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-line disabled:text-muted";
const secondary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-control bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-brand-wash";
const roleKeys = Object.keys(roles);
const testDevices = [
  "Redmi A2 (2 GB RAM)",
  "Samsung Galaxy A03 Core (2 GB RAM)",
  "Nokia C12 (2 GB RAM)",
];

function Label({ kind, reviewed = false }) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${kind === "source" ? "bg-brand-tint text-ink" : reviewed ? "bg-ink text-white" : "bg-surface text-ink"}`}
    >
      <span className="shrink-0">
        <Icon name={kind === "source" ? "info" : reviewed ? "check" : "sparkle"} size={13} />
      </span>
      {kind === "source"
        ? "Not textbook-verified"
        : reviewed
          ? "Teacher-reviewed"
          : "AI-prepared, not yet teacher-reviewed"}
    </span>
  );
}

function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const previous = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-[24px] border border-line bg-white p-5 text-ink shadow-2xl shadow-ink/25 backdrop:bg-ink/45 sm:p-7"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="dialog-title" className="font-display text-2xl font-bold">
          {title}
        </h2>
        <button
          className={`${secondary} w-11 shrink-0 !px-0`}
          aria-label="Close dialog"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function PhotoFlow({ grade }) {
  const [file, setFile] = useState();
  const [question, setQuestion] = useState("");
  const [preview, setPreview] = useState("");
  const [broken, setBroken] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(false);
  const [scenario, setScenario] = useState("hint");
  const resultHeading = useRef(null);
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);
  const refusal = refusals.find((item) => item.code === scenario);
  if (result)
    return (
      <div className="space-y-4">
        <div className="rounded-xl bg-brand-soft p-4">
          <p className="mb-2 text-sm font-bold text-accent">Sample response · Grade {grade}</p>
          <h3 tabIndex={-1} ref={resultHeading} className="mb-2 font-display text-xl font-bold">
            {refusal?.title ?? "Start with one step"}
          </h3>
          <p className="text-sm leading-6">
            {refusal?.message ??
              "For the sample equation 2x + 7 = 19, start by subtracting 7 from both sides. What equation do you have now?"}
          </p>
          {refusal ? (
            <p className="mt-3 text-sm font-bold">Sample code: {refusal.code}</p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              <Label kind="ai" />
              <Label kind="source" />
              <p className="w-full text-sm text-muted">
                Source: Studyroom sample explanation · Mathematics
              </p>
            </div>
          )}
        </div>
        <button className={secondary} onClick={() => setResult(false)}>
          Back to question
        </button>
      </div>
    );
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if ((!broken && file) || question.trim()) setResult(true);
      }}
    >
      <p className="text-sm leading-6 text-muted">
        Add a photo of just the question, or type it below. Photos stay on this screen and aren’t
        sent anywhere.
      </p>
      <label className="block cursor-pointer rounded-xl border border-dashed border-control bg-brand-wash p-4 text-center text-sm font-bold text-accent focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
        <span className="flex min-h-11 items-center justify-center gap-2">
          <Icon name="upload" />
          {file ? "Choose a different photo" : "Choose or take a photo"}
        </span>
        <input
          className="sr-only"
          type="file"
          accept="image/*"
          onChange={(event) => {
            const next = event.target.files?.[0];
            if (!next) return;
            if (!next.type.startsWith("image/") || next.size > 10 * 1024 * 1024) {
              setFile(undefined);
              setError("Choose an image smaller than 10 MB.");
              return;
            }
            setError("");
            setBroken(false);
            setPreview("");
            setFile(next);
          }}
        />
      </label>
      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}
      {file && (
        <div className="flex flex-wrap items-center gap-3">
          {preview &&
            (broken ? (
              <p role="alert" className="text-sm">
                Photo preview unavailable. Choose another photo or type the question.
              </p>
            ) : (
              <img
                className="h-28 w-36 rounded-lg bg-surface object-contain"
                src={preview}
                alt="Selected question preview"
                onError={() => setBroken(true)}
              />
            ))}
          <span className="min-w-0 flex-1 break-all text-sm">{file.name}</span>
          <button type="button" className={secondary} onClick={() => setFile(undefined)}>
            Remove
          </button>
        </div>
      )}
      <label className="block text-sm font-bold">
        Question{" "}
        <textarea
          rows={2}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="mt-1 block w-full rounded-xl border border-control p-3 font-normal placeholder:text-muted"
          placeholder="Type your question here…"
        />
      </label>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <label className="block max-w-full text-sm font-bold">
          Preview outcome
          <select
            value={scenario}
            onChange={(event) => setScenario(event.target.value)}
            className="mt-1 block min-h-11 max-w-full rounded-xl border border-control px-3 font-normal"
          >
            <option value="hint">Learning hint</option>
            {refusals.map((item) => (
              <option key={item.code} value={item.code}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className={primary} disabled={!question.trim() && (!file || broken)}>
          Show sample response <Icon name="arrow" size={16} />
        </button>
      </div>
    </form>
  );
}

export default function App() {
  const [role, setRole] = useState("Student");
  const [grade, setGrade] = useState(() => gradeOptions[Math.floor(gradeOptions.length / 2)]);
  const [view, setView] = useState("Overview");
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(lessons[0]);
  const [reviews, setReviews] = useState({});
  const [filter, setFilter] = useState("All");
  const [savedCards, setSavedCards] = useState([]);
  const [storageStatus, setStorageStatus] = useState("");
  const [offlineReady, setOfflineReady] = useState(false);
  const heading = useRef(null);
  const profile = roles[role];
  const reviewed = (id) => Boolean(reviews[`${grade}:${id}`]);
  const pending = lessons.filter((item) => !reviewed(item.id)).length;
  const canReview = role === "Subject teacher";
  const selectedCardId = `${grade}:${selected.id}`;
  const selectedIsSaved = savedCards.some((card) => card.id === selectedCardId);
  const usedBytes = savedCards.length ? revisionBytes(savedCards) : 0;
  useEffect(() => {
    const refresh = () => {
      try {
        setSavedCards(readRevisionCards(localStorage));
      } catch {
        setStorageStatus("Saved cards could not be read in this browser.");
      }
    };
    const sync = (event) => {
      if (event.key === revisionKey || event.key === null) refresh();
    };
    refresh();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    const workerUrl = new URL(
      `${import.meta.env.BASE_URL}revision-offline.js`,
      window.location.href,
    );
    if (workerUrl.origin !== window.location.origin) return;
    let mounted = true;
    void navigator.serviceWorker
      .register(workerUrl)
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        if (mounted) setOfflineReady(true);
      })
      .catch(() => {
        /* The UI keeps its offline readiness notice. */
      });
    return () => {
      mounted = false;
    };
  }, []);
  const go = (next) => {
    setStorageStatus("");
    setView(next);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => heading.current?.focus());
  };
  const openItem = (item) => {
    setStorageStatus("");
    setSelected(item);
    setModal("detail");
  };
  const updateCard = (id, card) => {
    try {
      const current = readRevisionCards(localStorage);
      const next = current.filter((item) => item.id !== id);
      if (card) next.push(card);
      if (!writeRevisionCards(localStorage, next)) {
        setStorageStatus(
          "The 1 MiB limit has been reached. Remove a saved card before adding this one.",
        );
        return;
      }
      setSavedCards(next);
      setStorageStatus(card ? "Revision card saved on this device." : "Revision card removed.");
    } catch {
      setStorageStatus(
        "Could not update saved cards. Check whether this browser allows local storage and has space available.",
      );
    }
  };
  const roleAction = () => {
    if (role === "Student") setModal("photo");
    else if (role === "Subject teacher") go("Review Studio");
    else if (role === "School admin") setModal("settings");
    else go("Activity");
  };
  const nav = [
    { label: "Overview", view: "Overview", icon: "home" },
    { label: profile.nav, view: "Activity", icon: "book" },
    { label: "Review Studio", view: "Review Studio", icon: "flask" },
    { label: "Offline revision", view: "Offline revision", icon: "download" },
    { label: "Safety & support", view: "Safety & support", icon: "shield" },
  ];
  const cards = [
    {
      icon: "camera",
      title: "Photo question",
      text: "Snap a homework question and get a helpful next step.",
      action: "Add a photo",
      tone: "bg-brand-soft text-accent",
      run: () => setModal("photo"),
    },
    {
      icon: "flask",
      title: "Review Studio",
      text:
        role === "Student"
          ? "See what’s been reviewed and where learning content comes from."
          : `${pending} ${pending === 1 ? "item" : "items"} awaiting teacher review for Grade ${grade}.`,
      action: "Explore the studio",
      tone: "bg-ink text-white",
      run: () => go("Review Studio"),
    },
    {
      icon: "shield",
      title: "Safety & support",
      text: "See how Studyroom responds when a question needs extra care.",
      action: "View safety examples",
      tone: "bg-surface text-ink",
      run: () => go("Safety & support"),
    },
  ];

  function activity(studio = false) {
    const rows = studio
      ? lessons.filter(
          (item) =>
            filter === "All" || (filter === "Reviewed" ? reviewed(item.id) : !reviewed(item.id)),
        )
      : lessons;
    return (
      <div className={`${panel} overflow-hidden`}>
        {rows.length === 0 && (
          <p className="p-5 text-sm text-muted">No items match this filter for Grade {grade}.</p>
        )}
        {rows.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openItem(item)}
            className="flex w-full cursor-pointer items-center gap-3 border-b border-line p-4 text-left last:border-b-0 hover:bg-brand-wash focus-visible:outline-offset-[-3px] sm:gap-4 sm:px-5"
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-xl ${item.id === "math" ? "bg-brand-soft text-accent" : "bg-surface text-ink"}`}
            >
              <Icon name={item.icon} />
            </span>
            <span className="grid min-w-0 flex-1 items-center gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:gap-4">
              <span>
                <span className="block text-sm font-bold">{item.title}</span>
                <span className="block text-sm text-muted">
                  {item.subject} · Grade {grade}
                </span>
              </span>
              <span className="flex flex-wrap gap-1.5">
                <Label kind="ai" reviewed={reviewed(item.id)} />
                <Label kind="source" />
                <span className="w-full text-sm text-muted">Source: {item.source}</span>
              </span>
            </span>
            {!studio && (
              <span className="hidden items-center gap-1.5 text-sm text-muted xl:flex">
                <Icon name="clock" size={15} />
                {item.when}
              </span>
            )}
            <span className="shrink-0 text-muted">
              <Icon name="chevron" size={17} />
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[235px_minmax(0,1fr)]">
      <aside className="flex flex-col border-b border-line bg-white lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:border-b-0">
        <div className="flex items-center gap-3 px-5 py-5 lg:px-6 lg:py-7">
          <img
            src="/logos/03-horizontal-lockup_light-colourway_transparent.svg"
            alt="Vidhwan Labs"
            className="h-14 w-auto max-w-full"
          />
        </div>
        <nav
          aria-label="Workspace"
          className="grid grid-cols-2 gap-1 px-3 pb-3 sm:grid-cols-3 lg:block lg:space-y-1 lg:px-4 lg:pt-5"
        >
          <p className="hidden px-3 pb-2 text-sm font-bold tracking-wide text-muted lg:block">
            WORKSPACE
          </p>
          {nav.map((item) => (
            <button
              key={item.view}
              aria-current={view === item.view ? "page" : undefined}
              onClick={() => go(item.view)}
              className={`flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-sm lg:gap-3 ${view === item.view ? "bg-brand-soft font-extrabold text-accent" : "font-semibold text-muted hover:bg-brand-wash"}`}
            >
              <span className="shrink-0">
                <Icon name={item.icon} size={19} />
              </span>
              {item.label}
            </button>
          ))}
          <button
            onClick={() => setModal("settings")}
            className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-muted hover:bg-brand-wash lg:gap-3"
          >
            <Icon name="settings" size={19} />
            Settings
          </button>
        </nav>
        <div className="mx-4 mt-auto mb-5 hidden rounded-2xl border border-line bg-surface p-3.5 lg:block">
          <p className="flex items-center gap-2 text-sm font-bold">
            <Icon name="grid" size={16} /> Design preview
          </p>
          <p className="mt-1 text-sm leading-5 text-muted">
            Settings reset after this session. Saved cards stay in this browser.
          </p>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex min-h-[75px] max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-7 lg:px-9">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span>Workspace</span>
              <Icon name="chevron" size={14} />
              <span className="font-bold text-ink">{view === "Activity" ? profile.nav : view}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <label className="relative flex items-center">
                <span className="sr-only">Preview role</span>
                <select
                  value={role}
                  onChange={(event) => {
                    setRole(event.target.value);
                    setView("Overview");
                  }}
                  className="min-h-11 cursor-pointer appearance-none rounded-xl border border-control bg-brand-wash pr-8 pl-3 text-sm font-bold text-ink"
                  style={{
                    backdropFilter: "none",
                    boxShadow: "rgba(0, 0, 0, 0.25) 0px 4px 4px 0px",
                    "--figma-make-local-effect-type": "DROP_SHADOW",
                  }}
                >
                  {roleKeys.map((key) => (
                    <option key={key}>{key}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-2.5 text-muted">
                  <Icon name="down" size={15} />
                </span>
              </label>
              <button
                className={secondary}
                onClick={() => setModal("settings")}
                style={{
                  backdropFilter: "none",
                  boxShadow: "rgba(0, 0, 0, 0.25) 0px 4px 4px 0px inset",
                  "--figma-make-local-effect-type": "INNER_SHADOW",
                }}
              >
                Grade {grade}
                <Icon name="down" size={15} />
              </button>
              <span
                title={profile.name}
                aria-label={profile.name}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-tint text-sm font-extrabold text-ink"
              >
                {profile.initials}
              </span>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-7 lg:px-9 lg:py-8">
          {view === "Overview" ? (
            <>
              <div className="mb-6">
                <h1
                  tabIndex={-1}
                  ref={heading}
                  className="font-display text-[clamp(1.85rem,3.5vw,2.55rem)] leading-tight font-extrabold tracking-[-.055em]"
                >
                  {profile.greeting}
                </h1>
                <p className="mt-1.5 text-base text-muted">
                  {role === "Student"
                    ? "What would you like to learn today?"
                    : `Here’s what’s happening in your Grade ${grade} workspace.`}
                </p>
              </div>
              <section
                aria-label="Featured workspace action"
                className="relative isolate overflow-hidden rounded-[24px] border border-brand-tint bg-linear-to-br from-brand-wash via-brand-soft to-brand-tint px-5 py-6 sm:px-8 lg:px-9 lg:py-7"
                style={{
                  filter: "none",
                  backdropFilter: "none",
                  boxShadow: "rgba(0, 0, 0, 0.25) 0px 4px 4px 0px inset",
                  "--figma-make-local-effect-type": "INNER_SHADOW",
                }}
              >
                <NotebookStage />
                <div className="relative max-w-[39rem] md:w-[59%]">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold tracking-[.075em] text-accent">
                    <Icon name="sparkle" size={13} /> GRADE {grade} · {role.toUpperCase()}
                  </div>
                  <h2 className="font-display text-[clamp(2rem,4.45vw,3.45rem)] leading-[1.02] font-extrabold tracking-[-.065em] whitespace-pre-line">
                    {profile.title}
                  </h2>
                  <p className="mt-3 max-w-[29rem] text-[15px] leading-6 text-muted">
                    {profile.copy}
                  </p>
                  <button onClick={roleAction} className={`${primary} mt-4`}>
                    {role === "Student" && <Icon name="camera" size={17} />}
                    {profile.action}
                    <Icon name="arrow" size={16} />
                  </button>
                </div>
              </section>
              <section aria-labelledby="quick-title" className="mt-7">
                <div className="mb-3">
                  <h2
                    id="quick-title"
                    className="font-display text-2xl font-extrabold tracking-[-.035em]"
                  >
                    Quick actions
                  </h2>
                  <p className="mt-0.5 text-sm text-muted">Jump into your learning tools.</p>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {cards.map((card) => (
                    <article
                      key={card.title}
                      className={`${panel} flex flex-col items-start p-4 sm:p-5`}
                    >
                      <span
                        className={`mb-3 grid size-11 place-items-center rounded-xl ${card.tone}`}
                      >
                        <Icon name={card.icon} size={21} />
                      </span>
                      <h3 className="font-display text-lg font-extrabold tracking-[-.02em]">
                        {card.title}
                      </h3>
                      <p className="mt-1 mb-1 flex-1 text-sm leading-5 text-muted">{card.text}</p>
                      <button
                        onClick={card.run}
                        className="flex min-h-11 cursor-pointer items-center gap-2 text-left text-sm font-extrabold text-accent hover:underline"
                      >
                        {card.action}
                        <Icon name="arrow" size={16} />
                      </button>
                    </article>
                  ))}
                </div>
              </section>
              <section aria-labelledby="recent-title" className="mt-6">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h2
                    id="recent-title"
                    className="font-display text-2xl font-extrabold tracking-[-.035em]"
                  >
                    {profile.activity}
                  </h2>
                  <button
                    className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-extrabold text-accent hover:underline"
                    onClick={() => go("Activity")}
                  >
                    View all activity <Icon name="arrow" size={16} />
                  </button>
                </div>
                {activity()}
              </section>
            </>
          ) : (
            <>
              <div className="mb-5">
                <p className="mb-2 text-sm font-bold text-accent">
                  GRADE {grade} · {role.toUpperCase()}
                </p>
                <h1
                  tabIndex={-1}
                  ref={heading}
                  className="font-display text-4xl font-extrabold tracking-[-.055em]"
                >
                  {view === "Activity" ? profile.activity : view}
                </h1>
                <p className="mt-2 text-base text-muted">
                  {view === "Review Studio"
                    ? "See which materials have been reviewed and where each explanation comes from."
                    : view === "Safety & support"
                      ? "Read the exact student-facing message for each refusal case in this prototype."
                      : view === "Offline revision"
                        ? "Keep text-only revision cards on this device. Photos and typed questions are never saved here."
                        : "Open an item to see its explanation, review status, and source."}
                </p>
              </div>
              {view === "Activity" && activity()}
              {view === "Review Studio" && (
                <>
                  <div className="mb-4 grid gap-3 sm:grid-cols-3">
                    {[
                      ["Total materials", lessons.length],
                      ["Awaiting review", pending],
                      ["Teacher-reviewed", lessons.length - pending],
                    ].map(([label, value]) => (
                      <div key={label} className={`${panel} p-4`}>
                        <p className="text-sm font-bold text-muted">{label}</p>
                        <p className="mt-1 font-display text-3xl font-extrabold">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Filter materials"
                    >
                      {["All", "Awaiting review", "Reviewed"].map((option) => (
                        <button
                          key={option}
                          aria-pressed={filter === option}
                          className={filter === option ? primary : secondary}
                          onClick={() => setFilter(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <p className="text-sm text-muted">
                      {canReview
                        ? "Open a material to mark or undo its review."
                        : "Read-only preview. The subject teacher can change review status."}
                    </p>
                  </div>
                  {activity(true)}
                </>
              )}
              {view === "Safety & support" && (
                <>
                  <p className="mb-4 text-sm text-muted">
                    Sample codes and copy for design review. The photo question flow uses these same
                    messages.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    {refusals.map((item) => (
                      <article key={item.code} className={`${panel} p-5`}>
                        <p className="mb-2 break-words text-sm font-bold text-accent">
                          {item.code}
                        </p>
                        <h2 className="font-display text-xl font-extrabold">{item.title}</h2>
                        <blockquote className="mt-3 rounded-xl bg-brand-wash p-4 text-base leading-7">
                          {item.message}
                        </blockquote>
                      </article>
                    ))}
                  </div>
                </>
              )}
              {view === "Offline revision" && (
                <>
                  <section className={`${panel} mb-4 p-5`} aria-labelledby="storage-heading">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 id="storage-heading" className="font-display text-xl font-extrabold">
                        Device storage
                      </h2>
                      <p className="text-sm font-bold">
                        {usedBytes.toLocaleString()} bytes used of 1 MiB
                      </p>
                    </div>
                    <meter
                      aria-label="Revision card storage used"
                      min={0}
                      max={revisionLimit}
                      value={Math.min(usedBytes, revisionLimit)}
                      className="my-2 h-3 w-full appearance-none overflow-hidden rounded-full bg-line [&::-webkit-meter-bar]:border-0 [&::-webkit-meter-bar]:bg-line [&::-webkit-meter-optimum-value]:bg-brand [&::-moz-meter-bar]:bg-brand"
                    />
                    <p className="text-sm text-muted">
                      {offlineReady
                        ? "Ready to reopen offline in this browser."
                        : import.meta.env.PROD
                          ? "Open the published app while online before relying on offline access."
                          : "This preview saves cards locally. Offline reopening is available in the published app after a connected visit."}{" "}
                      The limit applies to cards across all grades, not the app itself.
                    </p>
                    <p role="status" className="text-sm font-bold text-accent empty:hidden">
                      {storageStatus}
                    </p>
                  </section>
                  {savedCards.length === 0 ? (
                    <section className={`${panel} p-5`}>
                      <h2 className="font-display text-xl font-extrabold">No saved cards yet</h2>
                      <p className="mt-2 text-sm text-muted">
                        Open a learning item and select “Save revision card.”
                      </p>
                      <button className={`${secondary} mt-3`} onClick={() => go("Activity")}>
                        Browse learning items
                      </button>
                    </section>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {savedCards.map((card) => (
                        <article key={card.id} className={`${panel} space-y-3 p-5`}>
                          <p className="text-sm text-muted">
                            {card.subject} · Grade {card.grade}
                          </p>
                          <h2 className="font-display text-xl font-extrabold">{card.title}</h2>
                          <div className="flex flex-wrap gap-2">
                            <Label kind="ai" reviewed={card.reviewed} />
                            <Label kind="source" />
                          </div>
                          <p className="text-sm text-muted">Source: {card.source}</p>
                          <p className="text-base leading-7">{card.text}</p>
                          <button
                            className={secondary}
                            aria-label={`Remove ${card.title}, Grade ${card.grade}`}
                            onClick={() => {
                              updateCard(card.id);
                              requestAnimationFrame(() => heading.current?.focus());
                            }}
                          >
                            Remove card
                          </button>
                        </article>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </main>
      </div>
      {modal && (
        <Dialog
          title={
            modal === "photo"
              ? "Ask with a photo"
              : modal === "settings"
                ? "Workspace settings"
                : selected.title
          }
          onClose={() => setModal(null)}
        >
          {modal === "settings" && (
            <div className="space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-bold">Active grade</span>
                <select
                  value={grade}
                  onChange={(event) => setGrade(Number(event.target.value))}
                  className="min-h-11 w-full rounded-xl border border-control bg-white px-3 text-sm font-bold text-ink"
                >
                  {gradeOptions.map((option) => (
                    <option key={option} value={option}>
                      Grade {option}
                    </option>
                  ))}
                </select>
              </label>
              <p className="text-sm text-muted">
                This setting applies across all five role previews. Changes and review decisions are
                kept only while this preview is open.
              </p>
              <button className={primary} onClick={() => setModal(null)}>
                Done
              </button>
            </div>
          )}
          {modal === "photo" && <PhotoFlow grade={grade} />}
          {modal === "detail" && (
            <div className="space-y-4">
              <p className="text-sm text-muted">
                {selected.subject} · Grade {grade}
              </p>
              <div className="flex flex-wrap gap-2">
                <Label kind="ai" reviewed={reviewed(selected.id)} />
                <Label kind="source" />
              </div>
              <p className="text-sm text-muted">Source: {selected.source}</p>
              <p className="rounded-xl bg-brand-wash p-4 text-base leading-7">{selected.text}</p>
              {canReview && (
                <button
                  className={primary}
                  onClick={() =>
                    setReviews((previous) => ({
                      ...previous,
                      [`${grade}:${selected.id}`]: !previous[`${grade}:${selected.id}`],
                    }))
                  }
                >
                  <Icon name="check" size={16} />
                  {reviewed(selected.id) ? "Undo teacher review" : "Mark as teacher-reviewed"}
                </button>
              )}
              {canReview && (
                <p className="text-sm text-muted" aria-live="polite">
                  {reviewed(selected.id)
                    ? "Teacher review recorded in this session. Textbook verification is unchanged."
                    : "This item is awaiting teacher review."}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  className={secondary}
                  onClick={() =>
                    updateCard(
                      selectedCardId,
                      selectedIsSaved
                        ? undefined
                        : {
                            id: selectedCardId,
                            grade,
                            title: selected.title,
                            subject: selected.subject,
                            text: selected.text,
                            source: selected.source,
                            reviewed: reviewed(selected.id),
                          },
                    )
                  }
                >
                  <Icon name={selectedIsSaved ? "close" : "download"} size={16} />
                  {selectedIsSaved ? "Remove saved card" : "Save revision card"}
                </button>
                {selectedIsSaved && (
                  <button
                    className={secondary}
                    onClick={() => {
                      setModal(null);
                      go("Offline revision");
                    }}
                  >
                    Open offline revision
                  </button>
                )}
              </div>
              <p role="status" className="text-sm font-bold text-accent empty:hidden">
                {storageStatus}
              </p>
            </div>
          )}
        </Dialog>
      )}
    </div>
  );
}
