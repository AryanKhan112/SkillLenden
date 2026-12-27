import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Play,
  Pause,
  Camera,
  Film,
  Mic,
  Code2,
  PenTool,
  Check,
  MessagesSquare,
  Medal,
  ChartSpline,
  ChevronDown,
  Clock,
  BookOpen,
  Users,
} from "lucide-react";
import { SiReact, SiFigma } from "react-icons/si";
import {
  resource,
  go,
  useSwipe,
  Icon,
  useApp,
  Arrows,
  cover,
  Avatar,
  Stack,
  Person,
  art,
  courses,
  skills,
} from "./core";
export const portrait = (i: number) =>
  resource("/assets/portrait" + i + ".webp");
export function Burst({ rays = 12 }: { rays?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: rays }, (_, i) => (
        <path
          key={i}
          d="M50 3V53"
          stroke="currentColor"
          strokeWidth={79 / rays + 2}
          transform={"rotate(" + (360 * i) / rays + " 50 50)"}
        />
      ))}
    </svg>
  );
}
const scenes = [
  {
    label: "Learn",
    title: ["Your skills.", "Someone else’s", "superpower."],
    copy: "Learn from real people. Share what you know. Build skills, friendships and opportunities that grow with you.",
    action: "Start Learning Free",
    route: "",
    caption: "Learning React and teaching design",
    tags: [
      [SiReact, "Learning", "React", "course/1"],
      [SiFigma, "Teaching", "UI/UX design", "exchange/UI%2FUX"],
    ],
  },
  {
    label: "Share",
    title: ["Teach what", "you love.", "Learn in return."],
    copy: "Show a classmate how to frame a shot. Get a lesson in editing from them next. Find a partner whose skills complement yours.",
    action: "Find a Skill Match",
    route: "exchange",
    caption: "A student photographer with his camera",
    tags: [
      [Camera, "Teaching", "Photography", "course/5"],
      [Film, "Learning", "Video editing", "course/3"],
    ],
  },
  {
    label: "Connect",
    title: ["Share a project.", "Find your", "people."],
    copy: "Post a first draft, get another pair of eyes on it and meet the people you’ll build your next project with.",
    action: "Join the Community",
    route: "community",
    caption: "Two students reviewing a project",
    tags: [
      [MessagesSquare, "Discuss", "UI feedback", "community/UI%2FUX"],
      [Users, "Join", "Study group", "messages/12"],
    ],
  },
  {
    label: "Grow",
    title: ["One lesson.", "One more", "milestone."],
    copy: "Keep a weekly rhythm, turn lessons into finished projects and celebrate each milestone with your study circle.",
    action: "See Achievements",
    route: "achievements",
    caption: "A student celebrating a milestone",
    tags: [
      [ChartSpline, "Track", "Progress", "analytics"],
      [Medal, "Collect", "Badges", "achievements"],
    ],
  },
];
export function Stage({ explore }) {
  const [index, set] = useState(0),
    reduce = useReducedMotion(),
    [paused, toggle] = useState(!!reduce),
    [inView, visible] = useState(true),
    [hidden, hide] = useState(false),
    [focus, hold] = useState(false),
    ref = useRef<HTMLElement>(null),
    { open, modal } = useApp();
  const move = (n) => set((i) => (i + n + 4) % 4),
    swipe = useSwipe(move),
    scene = scenes[index],
    stop = paused || !inView || hidden || focus || !!modal;
  useEffect(() => {
    const key = (e) => {
      if (
        window.scrollY > innerHeight * 0.6 ||
        document.querySelector("dialog") ||
        /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft")
        move(e.key === "ArrowRight" ? 1 : -1);
    };
    const vis = () => hide(document.hidden);
    const ob = new IntersectionObserver(
      ([entry]) => visible(entry.isIntersecting),
      { threshold: 0.18 },
    );
    ob.observe(ref.current);
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("keydown", key);
    return () => {
      ob.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (reduce && !stop) {
      let t = setTimeout(() => move(1), 7000);
      return () => clearTimeout(t);
    }
  }, [reduce, index, stop]);
  useEffect(() => {
    let next = new Image();
    next.src = portrait((index + 1) % 4);
  }, [index]);
  return (
    <section
      className={"stage frame" + index}
      id="home"
      aria-roledescription="carousel"
      aria-label="Learn, share, connect and grow"
      ref={ref}
      {...swipe}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        let r = ref.current;
        r.style.setProperty("--mx", String(e.clientX / innerWidth - 0.5));
        r.style.setProperty("--my", String(e.clientY / innerHeight - 0.5));
      }}
    >
      <div className="composition">
        <div className="manifesto">
          <div className="motto">
            <Burst />
            Learn. Share. Grow. Together.
          </div>
          <div
            className="wording"
            key={index}
            aria-live={paused ? "polite" : "off"}
          >
            <h1>
              {scene.title.map((line, i) => (
                <span key={line}>
                  <span style={{ animationDelay: i * 0.075 + "s" }}>
                    {i === 2 ? <em>{line}</em> : line}
                  </span>
                </span>
              ))}
            </h1>
            <p>{scene.copy}</p>
          </div>
          <div
            className="hero-buttons"
            onMouseEnter={() => hold(true)}
            onMouseLeave={() => hold(false)}
            onFocus={() => hold(true)}
            onBlur={() => hold(false)}
          >
            <button
              className="primary"
              onClick={() => (index ? go(scene.route) : open("signup"))}
            >
              {scene.action}
            </button>
            <button className="watch" onClick={() => open("tour")}>
              <span>
                <Play fill="currentColor" />
              </span>{" "}
              Watch Demo
            </button>
          </div>
          <button
            className="plain peerline"
            onClick={() => explore("showcase")}
          >
            <Stack />
            <span>See what students are building</span>
          </button>
        </div>
        <div className="artboard">
          <div className="lens" />
          <svg className="sunburst" viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <pattern
                id="print"
                patternUnits="userSpaceOnUse"
                width="5"
                height="5"
              >
                <circle cx="2.5" cy="2.5" r="1" fill="#322088" opacity=".17" />
              </pattern>
            </defs>
            <g className="rosette">
              {Array.from({ length: 16 }, (_, k) => (
                <rect
                  key={k}
                  width="119"
                  height="310"
                  rx="59"
                  x="240.5"
                  y="1"
                  transform={"rotate(" + 22.5 * k + " 300 300)"}
                  fill="currentColor"
                />
              ))}
              <circle cx="300" cy="300" r="239" fill="url(#print)" />
            </g>
          </svg>
          <div className="cutout">
            <AnimatePresence initial={false}>
              <motion.img
                key={index}
                src={portrait(index)}
                alt={scene.caption}
                fetchPriority="high"
                initial={{ y: "18%", rotate: 6, scale: 0.92, opacity: 0 }}
                animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
                exit={{ x: "-19%", scale: 0.9, rotate: -7, opacity: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.7,
                  ease: [0.19, 0.85, 0.25, 1],
                }}
              />
            </AnimatePresence>
          </div>
          <svg
            className="inkmarks"
            viewBox="0 0 600 600"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M175 93q-17-4-28-3m43-16-25-30m45 21-5-35" />
            <path
              stroke="var(--primary)"
              strokeWidth="3"
              d="M476 50q73-20 58 13c-7 17-38-4-13-13q49-10 47 58m-13-15 12 19 13-18"
            />
            <path
              fill="#ffd957"
              d="M83 389q0 38 32 42-32 4-34 42-3-37-31-42 31-5 33-42Z"
            />
            <path d="M34 393v21m-10-11h21M536 519l19 16m-6-31 27 4m-37 21 4 22" />
          </svg>
          <div key={index} className="tagLayer">
            {scene.tags.map(([C, eyebrow, course, route]: any, k) => (
              <button
                key={course}
                className={"skillTag tag" + k}
                onClick={() => go(route)}
                onMouseEnter={() => hold(true)}
                onMouseLeave={() => hold(false)}
              >
                <span className="symbol">
                  <C />
                </span>
                <span>
                  <small>{eyebrow}</small>
                  <b>{course}</b>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="slidebar">
        <button className="plain browse" onClick={() => explore("preview")}>
          <ChevronDown /> Explore the Platform
        </button>
        <div className="chapterKeys">
          {scenes.map(({ label }, i) => (
            <button
              key={label}
              onClick={() => set(i)}
              aria-pressed={i === index}
            >
              {label}
              {i === index && (
                <i
                  style={{ animationPlayState: stop ? "paused" : "running" }}
                  onAnimationEnd={() => {
                    if (!stop) move(1);
                  }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="controlsV2">
          <Icon
            label={paused ? "Play slides" : "Pause slides"}
            onClick={() => toggle(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </Icon>
          <Arrows change={move} />
        </div>
      </div>
    </section>
  );
}

const steps = [
  [
    "Pick a project.",
    "Riya has designed a travel app. She wants to turn the screens into working React components.",
    "Choose a course",
    "discover",
  ],
  [
    "Find a partner.",
    "Arman knows React and wants to learn UI design. Their skills line up, and both have time in the evenings.",
    "See matches",
    "exchange",
  ],
  [
    "Trade lessons.",
    "Riya shows Arman how to prototype a booking flow. He helps her wire up a button that remembers a choice.",
    "Try a session",
    "sessions",
  ],
  [
    "Show your work.",
    "A real prototype beats another unfinished tutorial. Publish a project, ask for feedback and keep a record of what you learned.",
    "Explore milestones",
    "achievements",
  ],
];
export function Walkthrough() {
  const ref = useRef<HTMLElement>(null),
    [active, set] = useState(0),
    reduce = useReducedMotion();
  useEffect(() => {
    let job = 0,
      el = ref.current;
    function update() {
      job = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      let t = Math.min(
        1,
        Math.max(0, -r.top / Math.max(1, r.height - innerHeight)),
      );
      el.style.setProperty("--read", String(t));
      set(Math.min(3, Math.floor(t * 4)));
    }
    const onScroll = () => {
      if (!job) job = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(job);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <section id="how" className="process" ref={ref}>
      <div className="sticky">
        <div className="sequence">
          <div className="explain">
            <span className="eyebrow">How an exchange works</span>
            <h2>
              Two skills.
              <br />
              <em>One project.</em>
            </h2>
            {steps.map(([s, body, cta, route], i) => (
              <div key={s} className={"step " + (active === i ? "chosen" : "")}>
                <button
                  aria-expanded={active === i}
                  onClick={() => {
                    let el = ref.current;
                    if (reduce || innerWidth <= 800 || innerHeight < 640)
                      set(i);
                    else
                      scrollTo({
                        top:
                          el.offsetTop +
                          ((el.offsetHeight - innerHeight) * (i + 0.36)) / 4,
                        behavior: "smooth",
                      });
                  }}
                >
                  <span>0{i + 1}</span>
                  {s}
                </button>
                <div>
                  <p>{body}</p>
                  <a href={"#/" + route}>{cta}</a>
                </div>
              </div>
            ))}
          </div>
          <div className="proof">
            <div className="thread" />
            <div className="paper" key={active}>
              {active === 0 ? (
                <>
                  <img src={cover(0)} alt="Wayfinder mobile prototype" />
                  <h3>Wayfinder</h3>
                  <Person i={1} sub="Looking for a React mentor" />
                </>
              ) : active === 1 ? (
                <>
                  <div className="pair">
                    <Avatar i={1} size={100} />
                    <Burst />
                    <Avatar i={0} size={100} />
                  </div>
                  <h3>98% match</h3>
                  <p>
                    Riya teaches UI/UX
                    <br />
                    Arman teaches React
                  </p>
                  <small>Sample match · Evenings</small>
                </>
              ) : active === 2 ? (
                <>
                  <div className="talk">
                    <Avatar i={1} size={100} />
                    <Avatar i={2} size={100} />
                  </div>
                  <h3>Prototype clinic</h3>
                  <p>
                    “Try keeping the button width flexible so the text can
                    grow.”
                  </p>
                  <small>Sample session • 30 minutes</small>
                </>
              ) : (
                <>
                  <img src={cover(1)} alt="Working React project" />
                  <h3>First component shipped</h3>
                  <div className="wrap">
                    <Check />
                    React basics <b>+120 XP</b>
                  </div>
                </>
              )}
            </div>
            <span className="hand">
              {
                [
                  "Start with a sketch",
                  "Skills go both ways",
                  "Learn by doing",
                  "Ship it!",
                ][active]
              }
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
