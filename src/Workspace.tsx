import { Chart, Heatmap, Badge } from "./Activity";
import { portrait, Burst } from "./Stage";
import { RailControls } from "./core";
import { useState, useEffect, useRef } from "react";
import {
  Share2,
  Menu,
  PanelLeft,
  Search,
  Bell,
  Plus,
  Flame,
  Clock,
  Check,
  Bookmark,
  Play,
  LayoutGrid,
  List,
  Download,
  Focus,
  Star,
  Users,
  GraduationCap,
  MessageCircle,
  ChevronRight,
  Heart,
  Medal,
  X,
  CalendarPlus,
  Save,
  BookOpen,
  Settings,
  LogOut,
  Video,
} from "lucide-react";
import {
  Media,
  resource,
  AppContext,
  useApp,
  go,
  Logo,
  Theme,
  Avatar,
  Icon,
  pages,
  icons,
  routes,
  art,
  streak,
  people,
  courses,
  cover,
  photo,
  skills,
  Person,
  Arrows,
  Bar,
  Ring,
  Choice,
  SelectSkills,
  SendForm,
  Tabs,
  Empty,
  lessons,
  stamp,
  day,
  events,
  offer,
  want,
  score,
  times,
  levels,
  langs,
  zones,
  formats,
  toggle,
  useTimer,
  useSwipe,
  Stack,
  dateName,
} from "./core";
import { Community, Messages, Tutor, Sessions, Room } from "./Social";
import { useCallback } from "react";
export default function Workspace() {
  let { page, id, arg, d, open } = useApp(),
    [collapsed, fold] = useState(false),
    [menu, show] = useState(false),
    [focus, focusOn] = useState(false),
    [create, set] = useState(false),
    [pull, setPull] = useState(0),
    y = useRef(-1);
  useEffect(() => {
    show(false);
    set(false);
    focusOn(false);
  }, [page, id]);
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
        show(false);
        set(false);
        focusOn(false);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  let index = routes.indexOf(page),
    views = [
      Home,
      MySkills,
      Discover,
      Exchange,
      Community,
      Playlists,
      Sessions,
      Messages,
      Tutor,
      Awards,
      Board,
      Sessions,
      Notifications,
      Profile,
      Preferences,
      Analytics,
    ],
    View = views[index] || Home;
  let count = d.notifications.length - d.read;
  function nav(i, phone = false) {
    let C = icons[i];
    return (
      <a
        key={i}
        title={pages[i]}
        aria-label={pages[i]}
        aria-current={page === routes[i] ? "page" : undefined}
        href={"#/" + routes[i]}
        onClick={() => {
          show(false);
          set(false);
        }}
      >
        <C />
        <span>{phone && i === 0 ? "Home" : pages[i]}</span>
        {i === 12 && count > 0 && <em>{count}</em>}
      </a>
    );
  }
  return (
    <div
      className={
        "workspace " +
        (collapsed ? "fold " : "") +
        (menu ? "menu " : "") +
        (focus ? "focus " : "")
      }
      onTouchStart={(e) => {
        y.current =
          scrollY === 0 &&
          innerWidth <= 950 &&
          e.touches[0].clientY < 110 &&
          !(e.target as HTMLElement).closest(
            "canvas,.rail,.chatlog,input,textarea,video,button",
          )
            ? e.touches[0].clientY
            : -1;
      }}
      onTouchMove={(e) => {
        if (y.current >= 0)
          setPull(Math.min(100, Math.max(0, e.touches[0].clientY - y.current)));
      }}
      onTouchEnd={() => {
        if (pull >= 95 && !menu && !create) location.reload();
        setPull(0);
      }}
    >
      {pull > 40 && (
        <div className="toast">
          {pull > 94 ? "Release to refresh" : "Pull to refresh"}
        </div>
      )}
      {(menu || create) && (
        <div
          className="veil"
          onClick={() => {
            show(false);
            set(false);
          }}
        />
      )}
      <aside className="sidebar">
        <Logo />
        {[
          ["Learn", 0, 2, 1, 5, 15],
          ["Connect", 3, 4, 6, 7, 11],
          ["Progress", 8, 9, 10],
          ["Account", 12, 13, 14],
        ].map(([title, ...ids]) => (
          <div key={title} className="navGroup">
            <small>{title}</small>
            {ids.map((i) => nav(i))}
          </div>
        ))}
      </aside>
      <section className="desk">
        <header className="topbar">
          <Icon
            label="Toggle sidebar"
            onClick={() =>
              matchMedia("(max-width: 950px)").matches
                ? show(!menu)
                : fold(!collapsed)
            }
          >
            <PanelLeft />
          </Icon>
          <button
            aria-label="Search"
            className="search"
            onClick={() => open("search")}
          >
            <Search />
            <span>Search skills, people and courses</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button
            className="plain shareSite"
            aria-label="Share site"
            onClick={() =>
              open(
                "share",
                "https://skilllenden-learn-together.humblegrove1024.chatgpt.site/",
              )
            }
          >
            <Share2 />
            Share site
          </button>
          <span className="demo">Demo</span>
          {page !== "tutor" && page !== "room" && (
            <button
              className="floatLumi"
              aria-label="Ask Lumi"
              onClick={() => open("lumi")}
            >
              <img src={art(4)} alt="" />
            </button>
          )}
          <Theme />
          <Icon label="Notifications" onClick={() => go("notifications")}>
            <Bell />
            {count > 0 && <em>{count}</em>}
          </Icon>
          <button
            aria-label="My profile"
            className="plain"
            onClick={() => go("profile")}
          >
            <Avatar size={39} />
          </button>
        </header>
        <main
          className={"page " + page + "Page"}
          key={page + id + (page === "course" ? arg : "")}
        >
          {index > 0 && (
            <div className="row between pageTitle">
              <h1>{pages[index]}</h1>
              {index === 4 && (
                <button className="primary" onClick={() => open("post")}>
                  <Plus />
                  Create post
                </button>
              )}
            </div>
          )}
          {page === "course" ? (
            <Course focus={focus} focusOn={focusOn} />
          ) : page === "room" ? (
            <Room />
          ) : (
            <View />
          )}
        </main>
      </section>
      {create && (
        <div className="createMenu panel">
          {[
            "Create post",
            "Share resource",
            "Schedule session",
            "Add skill",
            "Create playlist",
            "Ask question",
          ].map((v, i) => (
            <button
              key={v}
              onClick={() => {
                set(false);
                open(
                  ["post", "post", "schedule", "skills", "playlist", "post"][i],
                  ["Post", "Resource", null, null, null, "Question"][i],
                );
              }}
            >
              {v}
            </button>
          ))}
        </div>
      )}
      <nav className="bottom">
        {nav(0, true)}
        {nav(2, true)}
        <Icon className="primary" label="Create" onClick={() => set(!create)}>
          {create ? <X /> : <Plus />}
        </Icon>
        {nav(4, true)}
        {nav(13, true)}
      </nav>
    </div>
  );
}
export function progress(d, i) {
  return Math.round(
    (d.done.filter((k) => k.startsWith(i + "-")).length / 3) * 100,
  );
}
function Card({ i, list = false }: { i: number; list?: boolean }) {
  let { d, patch, open, toast } = useApp(),
    c = courses[i],
    p = progress(d, i),
    saved = d.saved.includes(i);
  return (
    <article className={"card panel " + (list ? "list" : "")}>
      <a href={"#/course/" + i}>
        <img loading="lazy" alt={c.title} src={cover(i)} />
      </a>
      <div className="cardBody">
        <small>
          {c.topic} • {c.level}
        </small>
        <a href={"#/course/" + i}>
          <h3>{c.title}</h3>
        </a>
        <div className="row">
          <Avatar i={c.author} size={24} />
          <small>{people[c.author]}</small>
        </div>
        <Bar n={p} />
        <small>
          {p}% complete • {60 - Math.round((p * 3) / 100) * 20}s left
        </small>
        <div className="row">
          <button className="primary" onClick={() => go("course/" + i)}>
            <Play />
            {p === 100 ? "Review" : p ? "Resume" : "Start"}
          </button>
          <Icon
            label={saved ? "Remove bookmark" : "Bookmark"}
            aria-pressed={saved}
            onClick={() => {
              patch({ saved: toggle(d.saved, i) });
              toast(saved ? "Bookmark removed" : "Course saved");
            }}
          >
            <Bookmark fill={saved ? "currentColor" : "none"} />
          </Icon>
          <Icon label="Add to playlist" onClick={() => open("playlist", i)}>
            <Plus />
          </Icon>
        </div>
      </div>
    </article>
  );
}
function Rail({ ids, title, to }: any) {
  let ref = useRef<HTMLDivElement>(null);
  return (
    <section>
      <div className="row between">
        <h3>{title}</h3>
        <RailControls rail={ref} reset={ids.join(",")} />
      </div>
      <div className="rail" ref={ref}>
        {ids.map((i) => (
          <Card key={i} i={i} />
        ))}
      </div>
    </section>
  );
}
function Banner({ discover = false }) {
  let { d } = useApp(),
    [paused, pause] = useState(true),
    [n, set] = useState(0),
    change = (k) => set((n + k + (discover ? 6 : 5)) % (discover ? 6 : 5)),
    swipe = useSwipe(change),
    next =
      courses.find((c) => progress(d, c.id) > 0 && progress(d, c.id) < 100) ||
      courses.find((c) => d.learn.includes(c.topic)) ||
      courses[0];
  useTimer(8000, () => change(1), !paused);
  return (
    <div className={"banner billboard b" + n} {...swipe}>
      <Burst />
      <div key={n}>
        <small>
          {discover
            ? "Featured course"
            : [
                "Continue learning",
                "Live now",
                "Recommended exchange",
                "Weekly challenge",
                "Achievement spotlight",
              ][n]}
        </small>
        <h2>
          {discover
            ? courses[n].title
            : [
                next.title,
                "Figma prototype clinic",
                "Practice with Riya",
                "Finish three lessons",
                d.awards[0] || "First steps",
              ][n]}
        </h2>
        <button
          onClick={() =>
            go(
              discover
                ? "course/" + n
                : [
                    "course/" + next.id,
                    "sessions",
                    "exchange/UI%2FUX",
                    "achievements",
                    "achievements",
                  ][n],
            )
          }
        >
          {discover
            ? "View course"
            : [
                "Continue",
                "View session",
                "Find a match",
                "View challenge",
                "Open badges",
              ][n]}
        </button>
      </div>
      <img
        key={"img" + n}
        src={
          discover
            ? cover(n)
            : n === 0
              ? cover(next.id)
              : portrait([0, 2, 0, 1, 3][n])
        }
        alt=""
      />
      <div className="bannerControl">
        <Icon
          label={paused ? "Play featured slides" : "Pause featured slides"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <span>Ⅱ</span>}
        </Icon>
        <Arrows change={change} />
      </div>
    </div>
  );
}
const values = (d, len = 7) =>
  Array.from(
    { length: len },
    (_, i) => d.activity[stamp(Date.now() - (len - 1 - i) * day)] || 0,
  );
const sum = (a) => a.reduce((n, x) => n + x, 0);
function Home() {
  let { d } = useApp(),
    h = new Date().getHours(),
    stats = values(d, 14),
    week = sum(stats.slice(7)),
    last = sum(stats.slice(0, 7)),
    ongoing = courses
      .filter((c) => progress(d, c.id) > 0 && progress(d, c.id) < 100)
      .map((c) => c.id);
  return (
    <div className="col gap">
      <div className="row between">
        <div>
          <h1>Welcome back, {d.name.split(" ")[0]}!</h1>
          <p>
            Good {h < 12 ? "morning" : h < 18 ? "afternoon" : "evening"}.{" "}
            {
              [
                "Make time for one small lesson today.",
                "Share something you learned today.",
                "Try a new skill with a friend.",
              ][new Date().getDay() % 3]
            }
          </p>
        </div>
        <span className="chip">
          <Flame />
          {streak(d)} days
        </span>
      </div>
      <div className="split">
        <div className="col gap">
          <Banner />
          <div className="stats">
            {[
              [Clock, (week / 60).toFixed(1) + "h", "This week", "analytics"],
              [GraduationCap, d.teach.length, "Skills", "skills"],
              [BookOpen, d.lists.length, "Playlists", "playlists"],
              [Users, d.followers.length, "Followers", "profile"],
              [MessageCircle, d.invites.length, "Requests", "exchange"],
              [Medal, d.xp, "XP earned", "achievements"],
            ].map(([C, v, label, to]: any, i) => (
              <button key={label} className="panel" onClick={() => go(to)}>
                <C />
                <b>{v}</b>
                <small>{label}</small>
              </button>
            ))}
          </div>
          <Rail
            ids={ongoing.length ? ongoing : [0, 1, 2]}
            title={ongoing.length ? "Continue learning" : "Start a course"}
          />
          <Rail
            ids={courses
              .filter((c) => !ongoing.includes(c.id))
              .sort(
                (a, b) =>
                  +d.interests.includes(b.topic) -
                  +d.interests.includes(a.topic),
              )
              .map((c) => c.id)}
            title="Recommended for you"
          />
        </div>
        <div className="col gap">
          <div className="panel col">
            <div className="row between">
              <h3>Weekly goal</h3>
              <Icon label="Edit weekly goal" onClick={() => go("settings")}>
                <Settings />
              </Icon>
            </div>
            <div className="row">
              <Ring n={(week / (d.goal * 60)) * 100} />
              <p>
                {(week / 60).toFixed(1)} of {d.goal} hours
                <br />
                {week >= last ? "+" : ""}
                {week - last} min vs last week
              </p>
            </div>
            <Chart data={stats.slice(7)} compact />
            <button onClick={() => go("analytics")}>View analytics</button>
          </div>
          <div className="panel col">
            <div className="between">
              <h3>Up next</h3>
              <Icon label="Schedule session" onClick={() => go("sessions")}>
                <CalendarPlus />
              </Icon>
            </div>
            {events(d)
              .filter((s) => s.live || s.time > Date.now())
              .slice(0, 2)
              .map((s) => (
                <div className="col" key={s.id}>
                  <Person i={s.host} sub={<Countdown s={s} />} />
                  <b>{s.title}</b>
                  <button
                    onClick={() => go(s.live ? "room/" + s.id : "sessions")}
                  >
                    {s.live ? "Join live" : "View sessions"}
                  </button>
                </div>
              ))}
          </div>
          <div className="panel col">
            <h3>People to meet</h3>
            {[1, 3, 4].map((i) => (
              <Person key={i} i={i} action={<Follow i={i} />} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export function Countdown({ s }) {
  let [t, set] = useState(Date.now());
  useTimer(1000, () => set(Date.now()));
  let sec = Math.floor((s.time - t) / 1000);
  return (
    <span>
      {s.live || (sec <= 0 && sec > -3600)
        ? "Live now"
        : sec <= -3600
          ? "Ended"
          : Math.floor(sec / 3600) +
            "h " +
            (Math.floor(sec / 60) % 60) +
            "m " +
            (sec % 60) +
            "s"}
    </span>
  );
}
function Analytics() {
  let { d, open } = useApp(),
    [n, set] = useState(1),
    len = [1, 7, 30, 365][n],
    input = values(d, len),
    group = [1, 1, 5, 31][n],
    data = input.reduce((arr, v, i) => {
      let j = Math.floor(i / group);
      arr[j] = (arr[j] || 0) + v;
      return arr;
    }, []),
    total = sum(data),
    max = Math.max(...data, 1),
    pts = data.map((v, i) => [
      (i * 320) / Math.max(1, data.length - 1),
      110 - (100 * v) / max,
    ]),
    radar = courses.map((c, i) => {
      let a = (i * Math.PI) / 3,
        r = 10 + progress(d, i) * 0.66;
      return [90 + r * Math.sin(a), 90 - r * Math.cos(a)];
    });
  return (
    <div className="col">
      <div className="wrap between">
        <Tabs
          items={["Daily", "Weekly", "Monthly", "Yearly"]}
          value={n}
          onChange={set}
        />
        <button onClick={() => open("log")}>
          <Plus />
          Log practice
        </button>
      </div>
      <div className="duo">
        <div className="panel col">
          <h3>
            {total} minutes • last {len} {len === 1 ? "day" : "days"}
          </h3>
          <Chart key={n} data={data} len={len} group={group} />
          <small>
            {len > 1
              ? "Showing " +
                group +
                " day" +
                (group === 1 ? "" : "s") +
                " per interval, ending today."
              : "Log practice or finish a lesson to add minutes."}
          </small>
        </div>
        <div className="panel col">
          <h3>Course mastery</h3>
          <svg viewBox="0 0 180 180" height="215">
            {[25, 50, 75].map((r) => (
              <circle
                cx="90"
                cy="90"
                key={r}
                r={r}
                fill="none"
                stroke="var(--line)"
              />
            ))}
            <polygon
              points={radar.join(" ")}
              fill="var(--soft)"
              stroke="var(--primary)"
            />
          </svg>
          {courses.map((c) => (
            <div className="row between" key={c.id}>
              <small>{c.topic}</small>
              <b>{progress(d, c.id)}%</b>
            </div>
          ))}
        </div>
      </div>
      <div className="panel col">
        <h3>Learning activity • 24 weeks</h3>
        <Heatmap />
        <p>
          {streak(d)} day streak. {Math.max(0, d.goal * 60 - sum(values(d)))}{" "}
          minutes left to reach your weekly goal.
        </p>
      </div>
    </div>
  );
}
function Discover() {
  let [q, set] = useState(""),
    [skill, choose] = useState("All topics"),
    [lvl, level] = useState("All levels"),
    [list, mode] = useState(false);
  let results = courses.filter(
    (c) =>
      (skill === "All topics" || c.topic === skill) &&
      (lvl === "All levels" || c.level === lvl) &&
      (c.title + c.topic + people[c.author])
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <div className="col gap">
      <Banner discover />
      <input
        type="search"
        list="courses"
        placeholder="Find a course or mentor"
        aria-label="Course search"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      <datalist id="courses">
        {courses.map((c) => (
          <option key={c.id}>{c.title}</option>
        ))}
      </datalist>
      <div className="wrap">
        <Choice
          options={["All topics", ...skills.slice(0, 6)]}
          value={skill}
          onChange={choose}
        />
        <Choice
          options={["All levels", "Beginner", "Intermediate"]}
          value={lvl}
          onChange={level}
        />
        <Icon label="Grid" onClick={() => mode(false)} aria-pressed={!list}>
          <LayoutGrid />
        </Icon>
        <Icon label="List" onClick={() => mode(true)} aria-pressed={list}>
          <List />
        </Icon>
      </div>
      <div className={list ? "col" : "cards"}>
        {results.map((c) => (
          <Card i={c.id} key={c.id} list={list} />
        ))}
      </div>
      {!results.length && <Empty>No courses match these filters.</Empty>}
      <h3>Popular mentors</h3>
      <div className="cards">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div className="panel" key={i}>
            <Person i={i} action={<Follow i={i} />} />
          </div>
        ))}
      </div>
    </div>
  );
}
function Course({ focus, focusOn }) {
  let { d, patch, id, arg, open, reward } = useApp(),
    i = +id || 0,
    c = courses[i],
    [initialLesson] = useState(
      () => [0, 1, 2].find((k) => !d.done.includes(i + "-" + k)) ?? 0,
    ),
    j = arg !== undefined ? +arg : initialLesson,
    key = i + "-" + j,
    done = d.done.includes(key),
    v = useRef<HTMLVideoElement>(null),
    [tab, set] = useState(0);
  if (!c?.lessons[j]) return <Empty>Course not found.</Empty>;
  let [name, idea, task] = c.lessons[j],
    notes = d.notes[key] || [],
    discussion = d.threads[key] || [];
  function complete() {
    if (done) return;
    patch({
      done: [...d.done, key],
      activity: { ...d.activity, [stamp()]: (d.activity[stamp()] || 0) + 1 },
      study: [...d.study, Date.now()],
    });
    reward(
      progress(d, i) === 67 ? "Course completed" : "Lesson completed",
      120,
    );
  }
  return (
    <div className="col gap">
      <div className="row between">
        <h1>{c.title}</h1>
        <Icon
          label="Focus mode"
          aria-pressed={focus}
          onClick={() => focusOn(!focus)}
        >
          <Focus />
        </Icon>
      </div>
      <div className="split">
        <div className="col">
          <video
            controls
            playsInline
            preload="metadata"
            ref={v}
            key={key}
            poster={cover(i)}
            src={resource("/assets/v" + i + j + ".mp4")}
          />
          <div className="wrap between">
            <h3>
              {j + 1}. {name}
            </h3>
            <button className="primary" onClick={complete} disabled={done}>
              <Check />
              {done ? "Completed" : "Mark complete"}
            </button>
          </div>
          <Tabs
            items={["Lesson", "Notes", "Discussion", "Quiz"]}
            value={tab}
            onChange={set}
          />
          {tab === 0 ? (
            <div className="panel col">
              <p>{idea}</p>
              <b>Practice</b>
              <p>{task}</p>
              <a
                download={name + ".txt"}
                href={
                  "data:text/plain;charset=UTF-8," +
                  encodeURIComponent([name, idea, task].join("\n\n"))
                }
              >
                <Download /> Download exercise
              </a>
              <Person i={c.author} />
            </div>
          ) : tab === 1 ? (
            <>
              <SendForm
                placeholder="Add a timestamped note"
                button="Save"
                send={(text) =>
                  patch({
                    notes: {
                      ...d.notes,
                      [key]: [
                        ...notes,
                        { text, time: Math.floor(v.current.currentTime) },
                      ],
                    },
                  })
                }
              />
              {notes.map((n, i) => (
                <button
                  key={i}
                  onClick={() => (v.current.currentTime = n.time)}
                >
                  0:{String(n.time).padStart(2, "0")} • {n.text}
                </button>
              ))}
            </>
          ) : tab === 2 ? (
            <>
              <SendForm
                placeholder="Discuss this lesson"
                send={(text) =>
                  patch({
                    threads: { ...d.threads, [key]: [...discussion, text] },
                  })
                }
              />
              {discussion.map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            </>
          ) : (
            <Quiz i={i} j={j} />
          )}
        </div>
        <aside className="panel col">
          <h3>Course roadmap</h3>
          <small>{progress(d, i)}% completed • 3 lessons</small>
          <Bar n={progress(d, i)} />
          {c.lessons.map(([s], k) => (
            <button
              key={k}
              disabled={
                k > 0 &&
                !d.done.includes(i + "-" + (k - 1)) &&
                !d.done.includes(i + "-" + k)
              }
              className={k === j ? "primary" : ""}
              onClick={() => go("course/" + i + "/" + k)}
            >
              {d.done.includes(i + "-" + k) ? <Check /> : <Play />}
              {s}
            </button>
          ))}
          {done && j < 2 && (
            <button onClick={() => go("course/" + i + "/" + (j + 1))}>
              Next lesson
            </button>
          )}
          <button onClick={() => open("lumi")}>Discuss with Lumi</button>
          <button onClick={() => open("playlist", i)}>
            <Plus />
            Add to playlist
          </button>
        </aside>
      </div>
      <Rail
        title="Related courses"
        ids={[(i + 1) % 6, (i + 2) % 6, (i + 3) % 6]}
      />
    </div>
  );
}
export function Quiz({ i = 0, j = 0 }) {
  let [answer, pick] = useState(null),
    { d, patch, reward } = useApp(),
    key = i + "-" + j,
    opts = [
      lessons[i][j][2],
      lessons[(i + 1) % 6][j][2],
      lessons[(i + 3) % 6][j][2],
    ];
  return (
    <div className="panel col">
      <b>Which exercise practices “{lessons[i][j][0]}”?</b>
      {[0, 1, 2].map((k) => {
        let n = (k + i + j + 1) % 3;
        return (
          <button
            key={k}
            onClick={() => {
              pick(n);
              if (n === 0 && !d.quizzes.includes(key)) {
                patch({ quizzes: [...d.quizzes, key] });
                reward("Quiz solved", 30);
              }
            }}
          >
            {opts[n]}
          </button>
        );
      })}
      {answer !== null && (
        <p>
          {answer === 0
            ? "Correct! " + lessons[i][j][1]
            : "Try again. " + lessons[i][j][1]}
        </p>
      )}
    </div>
  );
}
function Playlists() {
  let { d, patch, id, open } = useApp(),
    list = d.lists[+id];
  if (list)
    return (
      <div className="col">
        <a href="#/playlists">All playlists</a>
        <div className="wrap">
          <h3>{list.name}</h3>
          <button onClick={() => open("editList", +id)}>Edit playlist</button>
        </div>
        {list.ids.map((i) => (
          <Card key={i} i={i} list />
        ))}
        {!list.ids.length && <Empty>Choose courses in Edit playlist.</Empty>}
      </div>
    );
  return (
    <div className="col gap">
      <button className="primary fit" onClick={() => open("playlist")}>
        <Plus />
        New playlist
      </button>
      <div className="cards">
        {d.lists.map((list, i) => (
          <a key={i} className="panel col" href={"#/playlists/" + i}>
            <img
              src={list.ids.length ? cover(list.ids[0]) : art(4)}
              style={{
                height: 155,
                objectFit: list.ids.length ? "cover" : "contain",
                borderRadius: 16,
              }}
              alt=""
            />
            <h3>{list.name}</h3>
            <small>{list.ids.length} courses</small>
          </a>
        ))}
      </div>
      <h3>Bookmarks</h3>
      {d.saved.length ? (
        <div className="cards">
          {d.saved.map((i) => (
            <Card i={i} key={i} />
          ))}
        </div>
      ) : (
        <Empty>Bookmark a course to see it here.</Empty>
      )}
    </div>
  );
}
function MySkills() {
  let { d, open } = useApp();
  return (
    <div className="col gap">
      <button className="primary fit" onClick={() => open("skills")}>
        Edit skills
      </button>
      {["teach", "learn"].map((field) => (
        <div className="panel col" key={field}>
          <h3>{field === "teach" ? "I can teach" : "I want to learn"}</h3>
          <div className="wrap">
            {d[field].map((s) => (
              <button
                key={s}
                onClick={() => go("exchange/" + encodeURIComponent(s))}
              >
                {s}
              </button>
            ))}
            {!d[field].length && <small>Add your first skill.</small>}
          </div>
        </div>
      ))}
      <h3>Mastery</h3>
      {courses.map((c) => (
        <a className="masteryLink" key={c.id} href={"#/course/" + c.id}>
          <img src={cover(c.id)} alt="" />
          {c.topic} • {progress(d, c.id)}%<Bar n={progress(d, c.id)} />
        </a>
      ))}
    </div>
  );
}
export function Follow({ i }) {
  let { d, patch } = useApp();
  return (
    <button
      className="mini"
      aria-pressed={d.following.includes(i)}
      onClick={() => patch({ following: toggle(d.following, i) })}
    >
      {d.following.includes(i) ? "Following" : "Follow"}
    </button>
  );
}
export function Request({ i }) {
  let { d, patch, reward, toast } = useApp(),
    pending = d.requests.includes(i),
    invited = d.invites.includes(i),
    matched = d.matched.includes(i);
  return (
    <button
      className="primary"
      disabled={matched}
      onClick={() => {
        if (invited) {
          patch({
            invites: toggle(d.invites, i),
            matched: [...d.matched, i],
            credits: d.credits + 1,
          });
          reward("Matched with " + people[i], 80);
        } else {
          patch({ requests: toggle(d.requests, i) });
          toast(
            pending ? "Request canceled" : "Exchange requested • Local demo",
          );
        }
      }}
    >
      {matched
        ? "Matched"
        : invited
          ? "Accept exchange"
          : pending
            ? "Cancel request"
            : "Request exchange"}
    </button>
  );
}
function Exchange() {
  let { d, id, arg, open } = useApp(),
    filters = [
      ["Skill", ...skills],
      ["Language", ...langs],
      ["Time zone", ...zones],
      ["Experience", ...levels],
      ["Availability", ...times],
      ["Format", ...formats],
    ],
    def = filters.map((a) => a[0]),
    [f, set] = useState(
      def.map((a, i) =>
        !i && id && skills.includes(id + (arg ? "/" + arg : ""))
          ? id + (arg ? "/" + arg : "")
          : a,
      ),
    ),
    [view, mode] = useState(0),
    [idx, pick] = useState(0);
  let attrs = (i) => [
    offer[i],
    langs[(i - 1) % 3],
    zones[Math.floor((i - 1) / 4)],
    levels[i % 3],
    times[(i - 1) % 3],
    formats[Math.floor(i / 2) % 3],
  ];
  let results = people
      .map((_, i) => i)
      .slice(1)
      .filter(
        (i) =>
          !d.blocked.includes(i) &&
          attrs(i).every((s, j) => f[j] === def[j] || s === f[j]),
      )
      .sort((a, b) => score(d, b) - score(d, a)),
    move = (n) => pick((idx + n + results.length) % results.length),
    swipe = useSwipe(move);
  return (
    <div className="col gap">
      <div className="filterstrip">
        {filters.map((a, j) => (
          <Choice
            key={j}
            label={a[0]}
            options={a}
            value={f[j]}
            onChange={(v) => {
              pick(0);
              set(f.map((s, k) => (k === j ? v : s)));
            }}
          />
        ))}
        <button
          onClick={() => {
            pick(0);
            set(def);
          }}
        >
          Clear
        </button>
      </div>
      <div className="wrap between">
        <Tabs items={["Swipe", "Grid", "List"]} value={view} onChange={mode} />
        <b>
          {results.length} matches • {d.credits} credits
        </b>
        {view === 0 && results.length > 1 && <Arrows change={move} />}
      </div>
      <div className={view === 1 ? "cards" : "col"}>
        {(!view ? results.slice(idx, idx + 1) : results).map((i) => (
          <article
            className={"panel col match mode" + view}
            {...(!view ? swipe : {})}
            key={i}
          >
            <div className="linkUp">
              <Burst />
              <Avatar size={90} />
              <span />
              <Ring n={score(d, i)} />
              <span />
              <Avatar i={i} size={90} />
            </div>
            <Person i={i} action={<b>★ 4.{(i % 3) + 7}</b>} />
            <div className="wrap">
              <b>Teaches {offer[i]}</b>
              <span className="chip">Wants {want[i]}</span>
            </div>
            <div className="wrap attributes">
              {attrs(i)
                .slice(1)
                .map((v) => (
                  <small key={v}>{v}</small>
                ))}
            </div>
            <details>
              <summary>Why this match?</summary>
              <p>
                43 base points, +28 for a skill you want, +20 for a skill you
                teach and +7 for matching availability.
              </p>
              <small>
                Shared interests •{" "}
                {d.interests
                  .filter((v) => [offer[i], want[i]].includes(v))
                  .join(", ") || "Explore together"}{" "}
                • {d.following.filter((j) => j !== i && j % 2 === i % 2).length}{" "}
                mutual connections
              </small>
            </details>
            <div className="wrap">
              <Request i={i} />
              <Icon label="Message" onClick={() => go("messages/" + i)}>
                <MessageCircle />
              </Icon>
              <Icon
                label="Schedule session"
                onClick={() => open("schedule", i)}
              >
                <CalendarPlus />
              </Icon>
            </div>
          </article>
        ))}
      </div>
      {!results.length && <Empty>No matches. Try clearing a filter.</Empty>}
    </div>
  );
}
function Awards() {
  let { d, open, patch, reward } = useApp(),
    n = d.study.filter((t) => Date.now() - t < 7 * day).length,
    won = d.awards.includes("Weekly explorer");
  return (
    <div className="col gap">
      <div className="banner">
        <div>
          <h2>Level {Math.floor(d.xp / 500) + 1}</h2>
          {d.xp} XP • {500 - (d.xp % 500)} to next level
          <Bar n={(d.xp % 500) / 5} />
        </div>
        <img src={art(3)} alt="Trophy" />
      </div>
      <div className="panel col">
        <h3>Weekly challenge</h3>
        <p>
          Complete three lessons in seven days. {Math.min(3, n)} of 3 complete.
        </p>
        <Bar n={(n / 3) * 100} />
        <button
          disabled={won}
          onClick={() =>
            n >= 3 ? reward("Weekly explorer", 200) : go("discover")
          }
        >
          {won ? "Reward claimed" : n >= 3 ? "Claim 200 XP" : "Explore lessons"}
        </button>
      </div>
      <div className="cards">
        {[...new Set<string>(d.awards)].map((s, i) => (
          <button
            key={s}
            className="panel col achievement"
            onClick={() =>
              open("share", d.name + " unlocked " + s + " on SkillLenden!")
            }
          >
            <Badge name={s} />
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
function Board() {
  let { d, patch } = useApp(),
    [n, set] = useState(0);
  let rows = people
    .map((name, i) => ({
      name,
      i,
      xp: i
        ? (people.length - i) * [64, 174, 240, 250][n] + (i % 3) * 100
        : n < 2
          ? d.events
              .filter((e) => Date.now() - e.time < (n ? 30 : 7) * day)
              .reduce((n, e) => n + e.xp, 0)
          : d.xp,
    }))
    .filter((o) => (o.i ? n !== 2 || d.following.includes(o.i) : d.compete))
    .sort((a, b) => b.xp - a.xp);
  return (
    <div className="col">
      <Tabs
        items={["Weekly", "Monthly", "Friends", "Community"]}
        value={n}
        onChange={set}
      />
      <button onClick={() => patch({ compete: !d.compete })}>
        {d.compete ? "Leave leaderboard" : "Join leaderboard"}
      </button>
      {!rows.length && (
        <Empty>Follow a classmate to see their progress here.</Empty>
      )}
      {rows.map((r, i) => (
        <div key={r.i} className="panel row rank">
          <b>#{i + 1}</b>
          <Person i={r.i} action={<b>{r.xp} XP</b>} />
        </div>
      ))}
    </div>
  );
}
function Notifications() {
  let { d, patch } = useApp();
  return (
    <div className="col">
      <button
        disabled={d.read === d.notifications.length}
        onClick={() => patch({ read: d.notifications.length })}
      >
        {d.read === d.notifications.length
          ? "All caught up"
          : "Mark all as read"}
      </button>
      {d.notifications.map((s, i) => (
        <p
          className={
            "panel " + (i < d.notifications.length - d.read ? "tint" : "")
          }
          key={i}
        >
          {s}
        </p>
      ))}
      {!d.notifications.length && <Empty>You’re all caught up.</Empty>}
    </div>
  );
}
function Profile() {
  let { d, id, open } = useApp(),
    i = people[+id] ? +id : 0;
  return (
    <div className="col gap">
      <div className="panel col">
        <img
          className="profilecover"
          src={i ? cover(i - 1) : d.cover || cover(5)}
          alt=""
        />
        <div className="row">
          <Avatar i={i} size={86} />
          <div>
            <h3>{i ? people[i] : d.name}</h3>
            <p>
              {i ? times[(i - 1) % 3] : d.availability} •{" "}
              {i ? offer[i] : d.interests.join(" • ")}
            </p>
          </div>
        </div>
        <p>
          {i
            ? "I teach " +
              offer[i] +
              " through hands-on projects. Looking for a practice partner in " +
              want[i] +
              "."
            : d.bio}
        </p>
        {!i && (
          <>
            <div className="wrap">
              <b>Teaching • {d.teach.join(", ")}</b>
              <b>Learning • {d.learn.join(", ")}</b>
            </div>
            <div className="wrap">
              <button onClick={() => open("people", d.followers)}>
                {d.followers.length} followers
              </button>
              <button onClick={() => open("people", d.following)}>
                {d.following.length} following
              </button>
              <button onClick={() => go("achievements")}>
                {d.awards.length} badges
              </button>
            </div>
            {/^https?:\/\//.test(d.website) && (
              <a href={d.website} target="_blank" rel="noreferrer">
                {d.website}
              </a>
            )}
          </>
        )}
        <div className="wrap">
          {i ? (
            <>
              <Request i={i} />
              <Follow i={i} />
              <button onClick={() => go("messages/" + i)}>Message</button>
              <button onClick={() => open("schedule", i)}>Schedule</button>
            </>
          ) : (
            <button onClick={() => go("settings")}>Edit profile</button>
          )}
          <button
            onClick={() =>
              open(
                "share",
                i
                  ? "https://skilllenden-learn-together.humblegrove1024.chatgpt.site/#/profile/" +
                      i
                  : "https://skilllenden-learn-together.humblegrove1024.chatgpt.site/",
              )
            }
          >
            {i ? "Share profile" : "Share SkillLenden"}
          </button>
        </div>
      </div>
      {!i && (
        <div className="panel col">
          <h3>Learning activity</h3>
          <Heatmap />
        </div>
      )}
      <h3>Projects</h3>
      <div className="rail">
        {(i
          ? [cover(i - 1)]
          : [
              ...d.posts
                .filter((p) => p.kind === "Project")
                .flatMap((p) => p.files),
              ...(d.name === "Arman" ? [cover(1), cover(2)] : []),
            ]
        ).map((f, k) => (
          <button className="plain" key={k} onClick={() => open("image", f)}>
            <div className="portfolio">
              <Media file={f} zoom={false} />
            </div>
          </button>
        ))}
        {!i && (
          <button onClick={() => open("post", "Project")}>Add project</button>
        )}
      </div>
      {i > 0 && (
        <div className="panel col">
          <h3>Student review • Example</h3>
          <p>
            “I came in with a half-finished {offer[i]} project. We broke it down
            and worked through the hardest part together.”
          </p>
          <Person i={(i % 10) + 1} />
        </div>
      )}
    </div>
  );
}
function Preferences() {
  let { d, account, login, patch, open, toast } = useApp();
  function image(e, key) {
    let f = e.target.files[0];
    if (!f) return;
    if (f.size > 800000) return toast("Choose an image smaller than 800 KB.");
    let r = new FileReader();
    r.onload = () => patch({ [key]: r.result });
    r.readAsDataURL(f);
  }
  return (
    <div className="col gap">
      <form
        className="panel form"
        onSubmit={(e) => {
          e.preventDefault();
          let obj = Object.fromEntries(new FormData(e.currentTarget));
          if (!String(obj.name).trim()) return toast("Please enter a name");
          patch({ ...obj, goal: +obj.goal });
          toast("Profile saved");
        }}
      >
        <h3>Your profile</h3>
        <label>
          Name
          <input name="name" defaultValue={d.name} maxLength={48} required />
        </label>
        <label>
          Bio
          <textarea name="bio" defaultValue={d.bio} />
        </label>
        <label>
          Portfolio or social link
          <input type="url" name="website" defaultValue={d.website} />
        </label>
        <label>
          Weekly goal in hours
          <input
            type="number"
            name="goal"
            min={1}
            max={80}
            defaultValue={d.goal}
            required
          />
        </label>
        <button className="primary">Save changes</button>
      </form>
      <div className="panel col">
        <label>
          Profile photo
          <input
            type="file"
            accept="image/*"
            onChange={(e) => image(e, "photo")}
          />
        </label>
        <label>
          Cover image {d.xp < 100 ? "• Unlock at 100 XP" : ""}
          <input
            type="file"
            accept="image/*"
            disabled={d.xp < 100}
            onChange={(e) => image(e, "cover")}
          />
        </label>
        <h3>Availability</h3>
        <Choice
          options={times}
          value={d.availability}
          onChange={(availability) => patch({ availability })}
        />
        <h3>Interests</h3>
        <SelectSkills field="interests" />
        <button onClick={() => open("skills")}>Edit skills</button>
        {!!d.blocked.length && (
          <>
            <h3>Blocked students</h3>
            {d.blocked.map((i) => (
              <Person
                key={i}
                i={i}
                action={
                  <button
                    onClick={() => patch({ blocked: toggle(d.blocked, i) })}
                  >
                    Unblock
                  </button>
                }
              />
            ))}
          </>
        )}
        <h3>Local account</h3>
        <small>{account || "Arman demo"} • Only on this device</small>
        <button onClick={() => open("login")}>Switch account</button>
        <button
          onClick={() => {
            login("");
            go("");
          }}
        >
          Log out
        </button>
      </div>
    </div>
  );
}
