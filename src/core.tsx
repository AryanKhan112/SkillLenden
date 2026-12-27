import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  LayoutDashboard,
  Layers,
  Compass,
  ArrowLeftRight,
  Users,
  LibraryBig,
  Video,
  MessagesSquare,
  Sparkles,
  Medal,
  Trophy,
  CalendarDays,
  Bell,
  UserRound,
  Settings,
  Sun,
  Moon,
  Orbit,
  ChevronDown,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  ChartNoAxesCombined,
} from "lucide-react";
import { get, set } from "idb-keyval";
import lessons from "./lessons.json";
export { lessons };
export const pages = [
  "Dashboard",
  "My Skills",
  "Discover",
  "Skill Exchange",
  "Community",
  "Playlists",
  "Live Sessions",
  "Messages",
  "AI Tutor",
  "Achievements",
  "Leaderboard",
  "Calendar",
  "Notifications",
  "Profile",
  "Settings",
  "Analytics",
];
export const icons = [
  LayoutDashboard,
  Layers,
  Compass,
  ArrowLeftRight,
  Users,
  LibraryBig,
  Video,
  MessagesSquare,
  Sparkles,
  Medal,
  Trophy,
  CalendarDays,
  Bell,
  UserRound,
  Settings,
  ChartNoAxesCombined,
];
export const routes = [
  "dashboard",
  "skills",
  "discover",
  "exchange",
  "community",
  "playlists",
  "sessions",
  "messages",
  "tutor",
  "achievements",
  "leaderboard",
  "calendar",
  "notifications",
  "profile",
  "settings",
  "analytics",
];
export const people = [
  "Arman",
  "Riya Sharma",
  "Aman Verma",
  "Neha Singh",
  "Kabir Mehta",
  "Ananya Patel",
  "Leo Park",
  "Sofia Diaz",
  "Theo Green",
  "Maya Davis",
  "Eli Cole",
  "Sara Iqbal",
];
export const skills = [
  "UI/UX",
  "React",
  "Data Science",
  "Video Editing",
  "Graphic Design",
  "Photography",
  "Python",
  "Figma",
  "JavaScript",
  "Marketing",
  "Communication",
  "Music",
  "Finance",
  "Artificial Intelligence",
];
export const offer = ["React", ...skills.slice(0, 11)],
  want = [
    "UI/UX",
    "React",
    "UI/UX",
    "Figma",
    "Python",
    "JavaScript",
    "React",
    "Photography",
    "Data Science",
    "Music",
    "Graphic Design",
    "Finance",
  ];
export const times = ["Evenings", "Weekends", "Mornings"],
  langs = ["English", "Hindi", "Spanish"],
  zones = ["Asia/Kolkata", "Europe/London", "America/New_York"],
  formats = ["Video", "Chat", "In person"],
  levels = ["Advanced", "Intermediate", "Beginner"];
export const resource = (path: string): string =>
  (window as any).skillAssets?.[path] || path;
export const cover = (i: number) => resource("/assets/c" + (i % 6) + ".webp"),
  art = (i: number) => resource("/assets/a" + i + ".webp"),
  photo = (i: number) => resource("/assets/p" + i + ".jpg");
export const courses = [
  "Design your first app in Figma",
  "React from the ground up",
  "Data stories with Python",
  "The art of the cut",
  "Product design in color",
  "Travel photography",
].map((title, i) => ({
  title,
  id: i,
  topic: skills[i],
  level: i % 2 ? "Intermediate" : "Beginner",
  author: i + 1,
  lessons: lessons[i],
}));
export const projects = [
  "Wayfinder • Travel app",
  "React component kit",
  "Pulse • Analytics",
  "The golden hour",
  "Sonic • Studio series",
  "Above the valley",
];
export const day = 86400000,
  stamp = (t = Date.now()) =>
    new Date(t - new Date(t).getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
export const dateName = (t: number) =>
  new Date(t).toLocaleString("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
export const init = (name = "Arman", demo = true): any => ({
  name,
  bio: demo
    ? "Full-stack developer learning to turn useful tools into intuitive experiences."
    : "",
  website: "",
  teach: demo ? ["React", "JavaScript"] : [],
  learn: demo ? ["UI/UX", "Figma"] : [],
  interests: demo ? ["React", "UI/UX", "Photography"] : [],
  goal: 10,
  availability: "Evenings",
  compete: true,
  done: demo ? ["0-0", "1-0", "1-1", "2-0"] : [],
  xp: demo ? 1240 : 0,
  credits: demo ? 5 : 0,
  activity: demo
    ? Object.fromEntries(
        Array.from({ length: 365 }, (_, i) => [
          stamp(Date.now() - i * day),
          i > 11 && i % 4 === 0
            ? 0
            : [50, 100, 65, 95, 45, 110, 75, 32, 64, 40, 50, 100, 70, 65][
                i % 14
              ],
        ]),
      )
    : {},
  lists: demo
    ? [
        { name: "Design foundations", ids: [0, 4] },
        { name: "Weekend code", ids: [1, 2] },
      ]
    : [],
  saved: [],
  following: demo ? [1, 3] : [],
  followers: demo ? [2, 4, 5, 6, 8, 10] : [],
  invites: demo ? [1, 5] : [],
  requests: [],
  matched: [],
  notes: {},
  threads: {},
  posts: [],
  comments: {},
  reactions: {},
  bookmarks: [],
  blocked: [],
  reports: [],
  votes: {},
  groups: demo ? ["UI/UX", "React"] : [],
  chats: {},
  conversations: [[]],
  notifications: demo
    ? ["Riya invited you to exchange skills", "Your next Figma lesson is ready"]
    : [],
  read: 0,
  reminders: [],
  joined: [],
  sessions: [],
  feedback: {},
  boards: {},
  collab: {},
  quizzes: [],
  awards: demo ? ["Design starter", "First steps", "Study partner"] : [],
  study: [],
  created: Date.now(),
  events: [],
  savedAt: Date.now(),
});
export function streak(d) {
  let i = 0,
    offset = d.activity[stamp()] ? 0 : 1;
  while (d.activity[stamp(Date.now() - (i + offset) * day)]) i++;
  return i;
}
export function score(d, i) {
  return (
    43 +
    Number(d.learn.includes(offer[i])) * 28 +
    Number(d.teach.includes(want[i])) * 20 +
    Number(d.availability === times[(i - 1) % 3]) * 7
  );
}
export function events(d) {
  return [
    ...d.sessions,
    ...[
      "Figma • Prototype clinic",
      "React hooks, live",
      "Data visualization lab",
      "Film editing circle",
    ].map((title, i) => ({
      title,
      id: "demo" + i,
      host: i + 1,
      time:
        i === 0 ? Date.now() - 1000 : d.created + [0, 3600000, day, 3 * day][i],
      live: i === 0,
    })),
  ].sort((a, b) => a.time - b.time);
}
export const AppContext = createContext<any>(null),
  useApp = () => useContext(AppContext);
export const go = (route: string) => {
  location.hash = "/" + route;
};
export const toggle = (arr: any[], v: any) =>
  arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
export function useTimer(ms: number, fn: () => void, on = true) {
  let f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    if (!on) return;
    let t = setInterval(() => f.current(), ms);
    return () => clearInterval(t);
  }, [ms, on]);
}
export function useSwipe(move: (i: number) => void) {
  let x = useRef(0);
  return {
    onTouchStart: (e) => (x.current = e.touches[0].clientX),
    onTouchEnd: (e) => {
      let dx = x.current - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 50) move(Math.sign(dx));
    },
  };
}
export function Logo() {
  return (
    <a className="brand" href="#/" aria-label="SkillLenden home">
      <img src={resource("/cap.svg")} alt="" />
      SkillLenden
    </a>
  );
}
export function Avatar({ i = 0, size = 42 }: { i?: number; size?: number }) {
  let { d } = useApp();
  return (
    <img
      className="avatar"
      alt={i ? people[i] : d.name}
      width={size}
      height={size}
      src={i ? photo(i) : d.photo || photo(0)}
    />
  );
}
export function Stack() {
  return (
    <div className="stack">
      {[1, 2, 9, 4].map((i) => (
        <Avatar key={i} i={i} size={34} />
      ))}
    </div>
  );
}
export function Person({
  i,
  sub,
  action,
}: {
  i: number;
  sub?: any;
  action?: any;
}) {
  let { d } = useApp();
  return (
    <div className="row person">
      <button className="plain row" onClick={() => go("profile/" + i)}>
        <Avatar i={i} />
        <span>
          <b>{i ? people[i] : d.name}</b>
          <small>{sub ?? (i ? offer[i] : d.teach.join(", "))}</small>
        </span>
      </button>
      {action}
    </div>
  );
}
export function Icon({
  label,
  children,
  onClick,
  className = "",
  ...rest
}: any) {
  return (
    <button
      title={label}
      aria-label={label}
      className={"icon " + className}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
export function Tabs({ items, value, onChange }: any) {
  return (
    <div className="tabs">
      {items.map((v, i) => (
        <button key={v} aria-pressed={value === i} onClick={() => onChange(i)}>
          {v}
        </button>
      ))}
    </div>
  );
}
export function Empty({ children }: any) {
  return (
    <div className="empty">
      <Orbit />
      {children}
    </div>
  );
}
export function Bar({ n }) {
  return (
    <div className="bar">
      <i style={{ width: Math.min(100, n) + "%" }} />
    </div>
  );
}
export function Ring({ n }) {
  return (
    <div
      className="ring"
      style={{
        background:
          "conic-gradient(var(--primary) " +
          Math.min(100, n) +
          "%,var(--soft) 0)",
      }}
    >
      <b>{Math.round(n)}%</b>
    </div>
  );
}
export function Choice({ options, value, onChange, label }: any) {
  return (
    <label className="select">
      <select
        aria-label={label || options[0]}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
      <ChevronDown size={16} />
    </label>
  );
}
export function SelectSkills({ field }) {
  let { d, patch } = useApp();
  return (
    <div className="wrap">
      {skills.map((v) => (
        <button
          className={d[field].includes(v) ? "primary" : ""}
          aria-pressed={d[field].includes(v)}
          key={v}
          onClick={() => patch({ [field]: toggle(d[field], v) })}
        >
          {d[field].includes(v) ? <Check /> : <Plus />}
          {v}
        </button>
      ))}
    </div>
  );
}
export function Theme() {
  let { theme, switchTheme } = useApp(),
    [open, show] = useState(false),
    T = [Sun, Moon, Orbit][theme];
  return (
    <div
      className="theme"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && show(false)}
    >
      <Icon
        label="Choose theme"
        onClick={() => show(!open)}
        aria-expanded={open}
      >
        <T />
      </Icon>
      {open && (
        <div className="pop panel">
          {[Sun, Moon, Orbit].map((C, i) => (
            <button
              aria-pressed={i === theme}
              key={i}
              onClick={(e) => {
                show(false);
                switchTheme(i, e);
              }}
            >
              <C />
              {["Light", "Dark", "Aurora"][i]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function Arrows({ change }) {
  return (
    <div className="row">
      <Icon label="Previous" onClick={() => change(-1)}>
        <ChevronLeft />
      </Icon>
      <Icon label="Next" onClick={() => change(1)}>
        <ChevronRight />
      </Icon>
    </div>
  );
}
export function Modal({ title, close, children, cls = "" }: any) {
  let ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    let el = ref.current;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      className={cls}
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialogbody">
        <div className="row between">
          <h3>{title}</h3>
          <Icon label="Close" onClick={close}>
            <X />
          </Icon>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export async function upload(file: File) {
  if (!file || file.size > 25e6) throw Error("Choose a file under 25 MB.");
  let id = crypto.randomUUID();
  await set(id, file);
  return { id, type: file.type, name: file.name };
}
export function Media({ file, zoom = true }: any) {
  let [url, change] = useState(typeof file === "string" ? file : ""),
    { open } = useApp();
  useEffect(() => {
    let src = "";
    if (typeof file === "string") change(file);
    else
      get(file.id).then((f) => {
        if (f) {
          src = URL.createObjectURL(f);
          change(src);
        }
      });
    return () => {
      if (src) URL.revokeObjectURL(src);
    };
  }, [file]);
  if (!url) return <small>Loading file…</small>;
  return file.type?.startsWith("video") ||
    url.endsWith("mp4") ||
    url.startsWith("data:video") ? (
    <video controls playsInline src={resource(url)} />
  ) : file.type?.startsWith("audio") ? (
    <audio controls src={resource(url)} />
  ) : !file.type || file.type.startsWith("image") ? (
    <img
      className="media"
      alt={file.name || "Student project"}
      src={resource(url)}
      onClick={zoom ? () => open("image", file) : undefined}
    />
  ) : (
    <a download={file.name} href={url}>
      {file.name}
    </a>
  );
}
export function SendForm({
  send,
  placeholder = "Write a message…",
  button = "Send",
}: any) {
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        let el = e.currentTarget.querySelector("input");
        if (el.value.trim()) {
          send(el.value.trim());
          el.value = "";
        }
      }}
    >
      <input
        required
        aria-label={placeholder}
        placeholder={placeholder}
        maxLength={1200}
      />
      <button className="primary">{button}</button>
    </form>
  );
}
export function RailControls({ rail, reset }: any) {
  const [overflow, show] = useState(false);
  useEffect(() => {
    let el = rail.current;
    if (!el) return;
    const size = () => show(el.scrollWidth > el.clientWidth + 3);
    el.scrollLeft = 0;
    size();
    let watch = new ResizeObserver(size);
    watch.observe(el);
    Array.from(el.children).forEach((child: Element) => watch.observe(child));
    return () => watch.disconnect();
  }, [reset]);
  if (!overflow) return null;
  function move(n) {
    const el = rail.current,
      w = el.firstElementChild?.offsetWidth + 20,
      max = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left:
        n > 0 && el.scrollLeft >= max - 5
          ? 0
          : n < 0 && el.scrollLeft < 4
            ? max
            : el.scrollLeft + w * n,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return <Arrows change={move} />;
}
