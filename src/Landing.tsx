import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Plus,
  Film,
  Camera,
  PenTool,
  ChartSpline,
  Sparkles,
  Play,
  Pause,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Star,
  Check,
  GraduationCap,
  Zap,
  Heart,
  MessageCircle,
  Globe2,
  Radio,
  Link,
  BookOpen,
  ArrowLeftRight,
} from "lucide-react";
import {
  SiReact,
  SiFigma,
  SiPython,
  SiJavascript,
  SiBlender,
  SiNotion,
  SiTypescript,
  SiGithub,
  SiTensorflow,
} from "react-icons/si";
import {
  RailControls,
  Logo,
  Theme,
  Arrows,
  Icon,
  Avatar,
  Stack,
  Person,
  Bar,
  Ring,
  art,
  cover,
  people,
  skills,
  courses,
  projects,
  useApp,
  useSwipe,
  useTimer,
  go,
  icons,
  offer,
  Tabs,
} from "./core";
import { Stage, Walkthrough, portrait, Burst } from "./Stage";
const tools = [
  ["Figma", SiFigma, "#f75037", 0],
  ["React", SiReact, "#10b4e5", 1],
  ["Python", SiPython, "#3775A8", 2],
  ["JavaScript", SiJavascript, "#eebc09", 1],
  ["Editing", Film, "#ed7413", 3],
  ["Photography", Camera, "currentColor", 5],
  ["Design", PenTool, "#9153de", 4],
  ["Data Science", ChartSpline, "#008989", 2],
  ["TensorFlow", SiTensorflow, "#fa8c23", 2],
  ["Canva", SiFigma, "#00bcca", 4],
] as const;
const links = [
  ["Home", "home"],
  ["Explore", "explore"],
  ["How It Works", "how"],
  ["Community", "showcase"],
  ["AI Tutor", "tutor"],
  ["Pricing", "pricing"],
];
function jump(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
      ? "instant"
      : "smooth",
  });
}
export function Landing() {
  let { open } = useApp(),
    [menu, setMenu] = useState(false),
    [active, setActive] = useState("home"),
    [scroll, setScroll] = useState(0);
  useEffect(() => {
    let update = () => {
      setScroll(window.scrollY > 800 ? 801 : window.scrollY > 55 ? 56 : 0);
      setActive(
        links
          .filter(
            ([, v]) =>
              v !== "tutor" &&
              document.getElementById(v)?.getBoundingClientRect().top < 180,
          )
          .at(-1)?.[1] || "home",
      );
    };
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    let key = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  return (
    <main className="landing">
      <header className={"sitehead " + (scroll > 55 ? "compact" : "")}>
        <Logo />
        <nav className={menu ? "opened" : ""}>
          {links.map(([name, id]) => (
            <button
              key={id}
              className={active === id ? "current" : ""}
              onClick={() => {
                setMenu(false);
                if (id === "tutor") open("lumi");
                else jump(id);
              }}
            >
              {name}
            </button>
          ))}
          <button
            className="onlymobile"
            onClick={() => {
              setMenu(false);
              open("login");
            }}
          >
            Log in
          </button>
        </nav>
        <div className="row headActions">
          <Theme />
          <button className="login plain" onClick={() => open("login")}>
            Log in
          </button>
          <button className="primary" onClick={() => open("signup")}>
            Get Started Free
          </button>
          <Icon
            className="onlymobile"
            label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Icon>
        </div>
      </header>
      <Stage explore={jump} />
      <section className="toolstrip" aria-label="Featured tools">
        <div>
          {tools.slice(0, 8).map(([name, C, color, i]) => (
            <button
              className="plain"
              key={name}
              onClick={() =>
                go(
                  name === "JavaScript"
                    ? "exchange/JavaScript"
                    : ["Notion", "GitHub", "Blender", "TypeScript"].includes(
                          name,
                        )
                      ? "discover"
                      : "course/" + i,
                )
              }
            >
              {name === "Figma" ? (
                <svg viewBox="0 0 24 36" style={{ width: 23 }}>
                  <path fill="#f24e1e" d="M12 0H6a6 6 0 0 0 0 12h6" />
                  <path fill="#ff7262" d="M12 0h6a6 6 0 0 1 0 12h-6" />
                  <path fill="#a259ff" d="M12 12H6a6 6 0 0 0 0 12h6" />
                  <circle cx="18" cy="18" r="6" fill="#1abcfe" />
                  <path fill="#0acf83" d="M12 24H6a6 6 0 1 0 6 6" />
                </svg>
              ) : (
                <C style={{ color }} />
              )}
              {name}
            </button>
          ))}
        </div>
      </section>
      <Universe />
      <Walkthrough />
      <Preview />
      <FeatureGrid />
      <Gallery />
      <Stories />
      <section className="final center" id="pricing">
        <div className="orbit" />
        {[1, 2, 3, 4].map((i) => (
          <Avatar key={i} i={i} size={72} />
        ))}
        <h2>
          Your next skill starts
          <br />
          with <em>someone.</em>
        </h2>
        <p>Free to join. Learn, teach and exchange skills without a card.</p>
        <button onClick={() => open("signup")}>Get Started Free</button>
      </section>
      <footer className="section">
        <div>
          <Logo />
          <p>Learn. Share. Grow. Together.</p>
          <small>Local demo • Sample people and activity</small>
        </div>
        <div>
          <b>Explore</b>
          {links.slice(1, 4).map(([a, b]) => (
            <button key={a} className="plain" onClick={() => jump(b)}>
              {a}
            </button>
          ))}
        </div>
        <div>
          <b>Workspace</b>
          <a href="#/dashboard">Dashboard</a>
          <a href="#/exchange">Skill Exchange</a>
          <a href="#/sessions">Live Sessions</a>
          <button
            className="plain"
            onClick={() =>
              open(
                "share",
                "https://skilllenden-learn-together.humblegrove1024.chatgpt.site/",
              )
            }
          >
            Share site
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            localStorage.setItem(
              "sl-news",
              e.currentTarget.querySelector("input").value,
            );
            open("newsletter");
          }}
        >
          <b>Learning newsletter</b>
          <small>Demo signup • Saved on this device</small>
          <div className="row">
            <input
              type="email"
              placeholder="Your email"
              required
              aria-label="Newsletter email"
            />
            <button className="primary">Join</button>
          </div>
        </form>
      </footer>
      {scroll > 800 && (
        <Icon
          label="Back to top"
          className="top"
          style={{
            background:
              "conic-gradient(var(--primary) " +
              (scroll / (document.documentElement.scrollHeight - innerHeight)) *
                100 +
              "%,var(--soft) 0)",
          }}
          onClick={() => jump("home")}
        >
          <ChevronUp />
        </Icon>
      )}
    </main>
  );
}
function Universe() {
  let [i, pick] = useState(0),
    c = [0, 1, 2, 3, 4, 5, 2, 0, 1, 4, 3, 3, 2, 2][i],
    mentor = i < 11 ? i + 1 : c + 1;
  return (
    <section className="section center" id="explore">
      <span className="eyebrow">Explore skills</span>
      <h2>What will you learn next?</h2>
      <div className="universe">
        <div className="sky">
          <svg
            className="connections"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {skills.map((s, k) => {
              let a = (k * 2 * Math.PI) / skills.length,
                r = k % 2 ? 44 : 29;
              return (
                <line
                  key={s}
                  x1="50"
                  y1="50"
                  x2={50 + r * Math.sin(a)}
                  y2={50 - r * Math.cos(a)}
                  stroke={k === i ? "var(--primary)" : "#8a7bef66"}
                  strokeWidth={k === i ? 0.38 : 0.16}
                />
              );
            })}
          </svg>
          <div className="orbit" />
          <img src={cover(c)} alt={courses[c].title} loading="lazy" />
          {skills.map((s, j) => {
            let a = (j * 2 * Math.PI) / skills.length,
              r = j % 2 ? 44 : 29;
            return (
              <button
                key={s}
                className={i === j ? "primary" : ""}
                style={{
                  left: 50 + r * Math.sin(a) + "%",
                  top: 50 - r * Math.cos(a) + "%",
                }}
                onFocus={() => pick(j)}
                onMouseEnter={() => pick(j)}
                onClick={() => pick(j)}
              >
                {s}
              </button>
            );
          })}
        </div>
        <div key={i} className="panel details">
          <img
            className="detailCover"
            src={cover(c)}
            alt={courses[c].title}
            loading="lazy"
          />
          <h3>{skills[i]}</h3>
          <small>{i < 11 ? "Available mentor" : "Related mentor"}</small>
          <Person i={mentor} />
          <small>Related course</small>
          <button className="plain" onClick={() => go("course/" + c)}>
            <BookOpen />
            {courses[c].title}
          </button>
          <button onClick={() => go("community/" + skills[c])}>
            <MessageCircle />
            {skills[c]} community
          </button>
          <button onClick={() => go("sessions")}>
            <Radio />
            Upcoming sessions
          </button>
          <button
            className="primary"
            onClick={() =>
              go(
                i < 11
                  ? "exchange/" + encodeURIComponent(skills[i])
                  : "exchange",
              )
            }
          >
            Explore matches
          </button>
        </div>
      </div>
    </section>
  );
}
export function Preview({ tour = false }) {
  let [tab, set] = useState(0),
    { close } = useApp();
  const [running, run] = useState(
    tour && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useTimer(5500, () => set((t) => (t + 1) % 6), running);
  let names = [
      "Dashboard",
      "Community",
      "Skill Exchange",
      "Live Sessions",
      "AI Tutor",
      "Analytics",
    ],
    routes = [
      "dashboard",
      "community",
      "exchange",
      "sessions",
      "tutor",
      "analytics",
    ];
  return (
    <section
      className={tour ? "tour" : "section center"}
      id={tour ? "tour" : "preview"}
    >
      {!tour && (
        <>
          <span className="eyebrow">Platform preview</span>
          <h2>Inside SkillLenden</h2>
        </>
      )}
      {tour && (
        <button className="plain" onClick={() => run(!running)}>
          {running ? <Pause /> : <Play />}
          {running ? "Pause" : "Play"} tour
        </button>
      )}
      <Tabs
        items={names}
        value={tab}
        onChange={(i) => {
          run(false);
          set(i);
        }}
      />
      <div className="mock panel">
        <aside>
          <Logo />
          {names.map((n, i) => (
            <button
              aria-pressed={tab === i}
              key={n}
              onClick={() => {
                run(false);
                set(i);
              }}
            >
              {n}
            </button>
          ))}
        </aside>
        <div key={tab} className="mockbody">
          <span className="eyebrow">Interactive demo</span>
          <h3>
            {
              [
                "Welcome back, Arman!",
                "The latest from Riya",
                "Riya wants to learn React",
                "Prototype clinic with Riya",
                "Hi, I’m Lumi!",
                "Your learning week",
              ][tab]
            }
          </h3>
          {tab === 5 ? (
            <Bars />
          ) : tab === 1 ? (
            <img src={cover(0)} alt="A student travel app" />
          ) : (
            <div className="row">
              <img
                src={
                  tab === 4
                    ? art(4)
                    : [cover(1), cover(0), portrait(0), portrait(2)][tab]
                }
                alt=""
              />
              <div>
                {tab === 0 ? (
                  <>
                    <Ring n={67} />
                    <b>React basics</b>
                  </>
                ) : tab === 4 ? (
                  <p>Let’s make a study plan.</p>
                ) : (
                  <Person i={1} />
                )}
              </div>
            </div>
          )}
          <button
            className="primary"
            onClick={() => {
              close();
              go(routes[tab]);
            }}
          >
            Open {names[tab]}
          </button>
        </div>
      </div>
    </section>
  );
}
function Bars() {
  return (
    <div className="bars">
      {[45, 72, 30, 60, 90, 68, 78].map((n, i) => (
        <i key={i} title={n + " minutes"} style={{ height: n + "%" }} />
      ))}
    </div>
  );
}
function FeatureGrid() {
  let names = [
      "Skill Exchange",
      "Personalized AI Tutor",
      "Live Sessions",
      "Community",
      "Recommendations",
      "Learning Playlists",
      "Progress Analytics",
      "Project Showcase",
      "Achievements",
      "Peer Mentorship",
    ],
    dest = [
      "exchange",
      "tutor",
      "sessions",
      "community",
      "discover",
      "playlists",
      "analytics",
      "community",
      "achievements",
      "profile/1",
    ];
  return (
    <section className="section featureIndex">
      <span className="eyebrow">Explore the workspace</span>
      <div>
        {names.map((name, i) => {
          let C = icons[[3, 8, 6, 4, 2, 5, 15, 13, 9, 1][i]];
          return (
            <button key={name} onClick={() => go(dest[i])}>
              <C />
              {name}
              <Plus />
            </button>
          );
        })}
      </div>
    </section>
  );
}
function Gallery() {
  let [cat, set] = useState(0),
    { open } = useApp(),
    ref = useRef<HTMLDivElement>(null);
  return (
    <section className="section" id="showcase">
      <span className="eyebrow">Community showcase • Examples</span>
      <div className="row between">
        <h2>Made by students</h2>
        <RailControls rail={ref} reset={cat} />
      </div>
      <Tabs
        value={cat}
        onChange={set}
        items={["All projects", "Design", "Technology", "Creative"]}
      />
      <div ref={ref} className="rail">
        {projects.map((s, i) =>
          cat && [1, 2, 2, 3, 1, 3][i] !== cat ? null : (
            <div className="project" key={s}>
              <button className="plain" onClick={() => open("image", cover(i))}>
                <img src={cover(i)} loading="lazy" alt={s} />
              </button>
              <h3>{s}</h3>
              <Person
                i={i + 1}
                action={
                  <Icon
                    label="Discuss project"
                    onClick={() => go("community/" + skills[i])}
                  >
                    <MessageCircle />
                  </Icon>
                }
              />
            </div>
          ),
        )}
      </div>
    </section>
  );
}
function Stories() {
  let [n, set] = useState(0),
    change = (k) => set((n + k + 3) % 3),
    swipe = useSwipe(change),
    { open } = useApp();
  return (
    <>
      <section className="impact">
        <div className="section">
          <div>
            <span className="eyebrow">Platform activity • Demo data</span>
            <h2>One global classroom</h2>
            <div className="wrap">
              {["12,480 learners", "896 exchanges", "42 countries"].map((s) => (
                <strong key={s}>{s}</strong>
              ))}
            </div>
          </div>
          <button className="plain" onClick={() => go("exchange")}>
            <img
              src={portrait(2)}
              loading="lazy"
              alt="Explore the student network"
            />
          </button>
        </div>
      </section>
      <section className="section story" {...swipe}>
        <button className="plain" onClick={() => open("story", n)}>
          <Avatar i={[1, 3, 4][n]} size={310} />
          <span>
            <Play fill="currentColor" />
            Play story
          </span>
        </button>
        <div key={n}>
          <span className="eyebrow">Student stories • Examples</span>
          <h3>
            “
            {
              [
                "I could design a travel app. Then Aman showed me how to turn my designs into working React components.",
                "A design partner helped me choose one clear question for every chart. Now my team can read the data at a glance.",
                "My first short film was six minutes too long. A fresh pair of eyes helped me find the story in three scenes.",
              ][n]
            }
            ”
          </h3>
          <b>{people[[1, 3, 4][n]]}</b>
          <p>
            {
              [
                "UI/UX to React",
                "Data to storytelling",
                "Editing to directing",
              ][n]
            }
          </p>
          <Arrows change={change} />
        </div>
      </section>
    </>
  );
}
