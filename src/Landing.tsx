import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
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
const slides = [
  "Learn something incredible.",
  "Teach what you love.",
  "Find your people.",
  "Turn progress into possibility.",
];
const copy = [
  "Learn from real people. Share what you know. Build skills, friendships and opportunities that grow with you.",
  "Share the skills you use every day. Match with a student who can teach you something in return.",
  "Meet students who share your interests. Get feedback on your work and start a project together.",
  "Turn practice into a habit. See your progress, unlock achievements and celebrate with your peers.",
];
const labels = [
  "Start Learning Free",
  "Find a Skill Match",
  "Join the Community",
  "See Achievements",
];
const tools = [
  ["Figma", SiFigma, "#f75037", 0],
  ["React", SiReact, "#10b4e5", 1],
  ["Python", SiPython, "#3775A8", 2],
  ["JavaScript", SiJavascript, "#eebc09", 1],
  ["Blender", SiBlender, "#ed7413", 4],
  ["Notion", SiNotion, "currentColor", 0],
  ["TypeScript", SiTypescript, "#2d79c7", 1],
  ["GitHub", SiGithub, "currentColor", 1],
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
  document
    .getElementById(id)
    ?.scrollIntoView({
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
      setScroll(window.scrollY);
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
          <button className="onlymobile" onClick={() => open("login")}>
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
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Icon>
        </div>
      </header>
      <Hero />
      <section className="toolstrip" aria-label="Featured tools">
        <div>
          {tools.slice(0, 8).map(([name, C, color, i]) => (
            <button
              className="plain"
              key={name}
              onClick={() => go("course/" + i)}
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
      <Chapters />
      <Preview />
      <FeatureGrid />
      <Gallery />
      <Stories />
      <section className="section center" id="pricing">
        <span className="eyebrow">Pricing</span>
        <h2>Learn together for free.</h2>
        <p>
          Exchange skills, join sessions and build your own playlists. No card
          required.
        </p>
        <button className="outline" onClick={() => open("signup")}>
          Create a free account
        </button>
      </section>
      <section className="final center">
        <div className="orbit" />
        {[1, 2, 3, 4].map((i) => (
          <Avatar key={i} i={i} size={72} />
        ))}
        <h2>
          Your next skill starts
          <br />
          with someone.
        </h2>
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
            onClick={() => open("share", location.href)}
          >
            Share on social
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
function Hero() {
  let { open } = useApp(),
    reduce = useReducedMotion(),
    [slide, setSlide] = useState(0),
    [paused, pause] = useState(!!reduce),
    [hover, hold] = useState(false),
    ref = useRef<HTMLElement>(null),
    [cycle, next] = useState(0);
  let change = (step: number) => {
    setSlide((x) => (x + 4 + step) % 4);
    next((x) => x + 1);
  };
  useEffect(() => {
    if (paused || hover) return;
    let timer = setTimeout(() => change(1), 7000);
    return () => clearTimeout(timer);
  }, [cycle, paused, hover]);
  useEffect(() => {
    let key = (e: KeyboardEvent) => {
      if (
        document.querySelector("dialog") ||
        window.scrollY > innerHeight * 0.75 ||
        /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName)
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft")
        change(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  let swipe = useSwipe(change);
  return (
    <section
      id="home"
      ref={ref}
      className={"hero slide" + slide}
      {...swipe}
      onPointerMove={(e) => {
        if (!reduce && e.pointerType === "mouse") {
          ref.current.style.setProperty(
            "--x",
            (e.clientX / innerWidth - 0.5) * 24 + "px",
          );
          ref.current.style.setProperty(
            "--y",
            (e.clientY / innerHeight - 0.5) * 21 + "px",
          );
        }
      }}
    >
      <div className="dots" />
      <div className="heroMain">
        <div className="herotext">
          <div className="kicker">
            <Sparkles size={17} fill="currentColor" />
            Learn. Share. Grow. Together.
          </div>
          <h1>
            <span>Your skills.</span>
            <span>Someone else’s</span>
            <span>
              <em>superpower.</em>
              <svg className="flourish" viewBox="0 0 400 24">
                <path
                  d="M3 20Q175 -8 392 14Q398 16 392 17Q190 6 4 23Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </h1>
          <p key={slide}>{copy[slide]}</p>
          <div className="heroActions">
            <button
              className="primary"
              onClick={() =>
                slide
                  ? go(["", "exchange", "community", "achievements"][slide])
                  : open("signup")
              }
            >
              {labels[slide]}
            </button>
            <button className="outline" onClick={() => open("tour")}>
              <Play size={17} fill="currentColor" /> Watch Demo
            </button>
          </div>
          <button className="plain peers" onClick={() => jump("showcase")}>
            <Stack />
            <span>
              <strong>Learn with peers</strong>
              <small>Explore the community</small>
            </span>
          </button>
        </div>
        <div
          className="visual"
          onMouseEnter={() => hold(true)}
          onMouseLeave={() => hold(false)}
        >
          <div className="orbit" />
          <div className="orbit o2" />
          <div className="glow" />
          <div className="depth">
            <AnimatePresence mode="popLayout">
              <motion.div
                className="illustration"
                key={slide}
                initial={{ opacity: 0, scale: 0.8, y: 32, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85, rotate: 7, y: -35 }}
                transition={{
                  duration: reduce ? 0 : 0.78,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img
                  fetchPriority="high"
                  src={art(slide)}
                  alt={
                    [
                      "Lumi waving from a laptop surrounded by books and skill icons",
                      "Students swapping design and development skills",
                      "Learners connected around the world",
                      "A gold trophy and rising progress chart",
                    ][slide]
                  }
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <button className="glass student" onClick={() => go("profile/1")}>
            <span className="online">
              <Avatar i={1} size={39} />
            </span>
            <span>
              <b>Riya Sharma</b>
              <small>UI/UX Designer</small>
            </span>
          </button>
          <button className="glass xp" onClick={() => go("achievements")}>
            <span>
              <Zap fill="#ffb323" stroke="#ff990e" />
            </span>
            +120 XP
          </button>
          {slide !== 0 && (
            <h3 className="caption" key={slide}>
              {slides[slide]}
            </h3>
          )}
        </div>
      </div>
      <div className="heroFoot">
        <button className="plain exploreBtn" onClick={() => jump("preview")}>
          <span>
            <ChevronDown />
          </span>
          Explore the Platform
        </button>
        <div className="controls">
          <Arrows change={change} />
          <div className="segments">
            {slides.map((s, i) => (
              <button
                title={s}
                key={i}
                onClick={() => change(i - slide)}
                aria-label={s}
                aria-pressed={i === slide}
              >
                {i === slide && (
                  <span
                    key={cycle}
                    style={{
                      animationPlayState:
                        hover || paused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          <Icon
            label={paused ? "Play slides" : "Pause slides"}
            onClick={() => pause(!paused)}
          >
            {paused ? (
              <Play fill="currentColor" />
            ) : (
              <Pause fill="currentColor" />
            )}
          </Icon>
        </div>
        <div className="slidelabel">
          <b>0{slide + 1}</b>
          <i />
          {["Learn", "Share", "Connect", "Grow"][slide]}
        </div>
      </div>
    </section>
  );
}
function Universe() {
  let [i, pick] = useState(0),
    c = [0, 1, 2, 3, 4, 5, 2, 0, 1, 4, 3, 3, 2, 2][i],
    mentor = Math.min(i + 1, 11);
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
          <img src={art(4)} alt="Lumi" loading="lazy" />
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
            onClick={() => go("exchange/" + skills[i])}
          >
            Explore matches
          </button>
        </div>
      </div>
    </section>
  );
}
const chapters = [
  "Discover your interests",
  "Match with the right people",
  "Exchange knowledge",
  "Grow and earn achievements",
];
function Chapters() {
  let ref = useRef<HTMLElement>(null),
    [i, set] = useState(0);
  useEffect(() => {
    let scroll = () => {
      let box = ref.current.getBoundingClientRect();
      set(
        Math.max(
          0,
          Math.min(3, Math.floor((-box.top / (box.height - innerHeight)) * 4)),
        ),
      );
    };
    window.addEventListener("scroll", scroll);
    return () => removeEventListener("scroll", scroll);
  }, []);
  return (
    <section id="how" ref={ref}>
      <div className="sticky">
        {chapters.map((s, j) => (
          <div
            key={s}
            className={"chapter " + (i === j ? "show" : "")}
            style={{ transform: "translateX(" + 100 * (j - i) + "%)" }}
          >
            <div>
              <span className="eyebrow">How it works / 0{j + 1}</span>
              <h2>{s}</h2>
              <p>{copy[j]}</p>
              <button
                className="primary"
                onClick={() =>
                  go(["discover", "exchange", "sessions", "achievements"][j])
                }
              >
                {
                  [
                    "Choose a course",
                    "Meet mentors",
                    "Join a session",
                    "View milestones",
                  ][j]
                }
              </button>
            </div>
            <img src={art(j)} alt="" loading="lazy" />
          </div>
        ))}
        <div className="tracks">
          {chapters.map((s, j) => (
            <button
              key={s}
              aria-label={s}
              aria-pressed={j === i}
              onClick={() =>
                window.scrollTo({
                  top:
                    ref.current.offsetTop +
                    ((j + 0.1) * (ref.current.offsetHeight - innerHeight)) / 4,
                  behavior: "smooth",
                })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export function Preview({ tour = false }) {
  let [tab, set] = useState(0),
    { close } = useApp();
  useTimer(4000, () => set((t) => (t + 1) % 6), tour);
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
      <Tabs items={names} value={tab} onChange={set} />
      <div className="mock panel">
        <aside>
          <Logo />
          {names.map((n, i) => (
            <button aria-pressed={tab === i} key={n} onClick={() => set(i)}>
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
              <img src={art([0, 1, 1, 2, 4, 3][tab])} alt="" />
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
    <section className="section">
      <h2>Ways to learn together</h2>
      <div className="bento">
        {names.map((name, i) => (
          <button
            className={"panel tile t" + i}
            key={name}
            onClick={() => go(dest[i])}
          >
            <h3>{name}</h3>
            {i === 6 ? (
              <Bars />
            ) : i === 0 ? (
              <div className="row">
                <Avatar i={1} size={74} />
                <ArrowLeftRight />
                <Avatar i={2} size={74} />
              </div>
            ) : i === 3 ? (
              <Stack />
            ) : i === 9 ? (
              <Avatar i={1} size={86} />
            ) : (
              <img
                loading="lazy"
                src={
                  {
                    1: art(4),
                    2: art(2),
                    4: cover(1),
                    5: cover(3),
                    7: cover(0),
                    8: art(3),
                  }[i]
                }
                alt=""
              />
            )}
            <span>
              {
                [
                  "Compare skills",
                  "Quiz me on React",
                  "Preview a room",
                  "Find a circle",
                  "Browse courses",
                  "Build a playlist",
                  "See this week",
                  "Share your work",
                  "Collect trophies",
                  "Meet Riya",
                ][i]
              }
            </span>
          </button>
        ))}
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
        <Arrows
          change={(n) =>
            ref.current.scrollBy({ left: 330 * n, behavior: "smooth" })
          }
        />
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
              src={art(2)}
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
