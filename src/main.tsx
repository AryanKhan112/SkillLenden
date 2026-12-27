import React, { Suspense, lazy, useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { z } from "zod";
import { MotionConfig } from "motion/react";
import { Check, Copy, Search } from "lucide-react";
import {
  Avatar,
  resource,
  AppContext,
  useApp,
  init,
  go,
  Modal,
  art,
  Media,
  Bar,
  SelectSkills,
  Person,
  score,
  Choice,
  times,
  people,
  courses,
  skills,
  pages,
  routes,
  stamp,
} from "./core";
import { Landing, Preview } from "./Landing";
import "./style.css";
import "./app.css";
import "./mobile.css";
import "./studio.css";
import "./workbench.css";
const Workspace = lazy(() => import("./Workspace"));
const Features = lazy(() => import("./Features"));
const Loader = () => (
  <div className="loading" role="status">
    <img src={resource("/cap.svg")} alt="Loading SkillLenden" />
  </div>
);
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
function parse() {
  return location.hash
    .replace(/^#\/?/, "")
    .split("/")
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return "";
      }
    });
}
function App() {
  let [path, route] = useState(parse),
    [page, id, arg] = path,
    [theme, choose] = useState(
      [0, 1, 2][Number(localStorage.getItem("theme"))] ?? 0,
    ),
    [account, setAccount] = useState(localStorage.getItem("sl-user") || ""),
    [d, setD] = useState(() => read("sl:" + account, init())),
    [modal, setModal] = useState(null),
    [msg, notify] = useState(""),
    [intro, start] = useState(
      !page &&
        !localStorage.getItem("sl-visited") &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    tm = useRef<number>(0);
  function toast(s) {
    notify(s);
    clearTimeout(tm.current);
    tm.current = window.setTimeout(() => notify(""), 3000);
  }
  const activeAccount = useRef(account);
  activeAccount.current = account;
  function patch(v) {
    if (account !== activeAccount.current) return;
    setD((prev) => ({
      ...prev,
      ...(typeof v === "function" ? v(prev) : v),
      savedAt: Date.now(),
    }));
  }
  function open(type, data = null) {
    setModal({ type, data });
  }
  function close() {
    setModal(null);
  }
  function login(key, name?) {
    let next = name ? init(name, false) : read("sl:" + key, init());
    localStorage.setItem("sl-user", key);
    setAccount(key);
    setD(next);
    close();
    go(name ? "onboarding" : "dashboard");
  }
  function reward(label, xp = 50) {
    patch((s) => ({
      xp: s.xp + xp,
      awards: [label, ...s.awards],
      notifications: [label + " • +" + xp + " XP", ...s.notifications],
      events: [{ time: Date.now(), xp }, ...s.events],
    }));
    open("reward", { label, xp });
  }
  function switchTheme(i, e) {
    let el = document.documentElement;
    el.style.setProperty("--tx", e.clientX + "px");
    el.style.setProperty("--ty", e.clientY + "px");
    let f = () => {
      el.dataset.theme = i;
      localStorage.setItem("theme", i);
      flushSync(() => choose(i));
    };
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? document.startViewTransition(f)
      : f();
  }
  useEffect(() => {
    document.documentElement.dataset.theme = String(theme);
    localStorage.setItem("sl-visited", "1");
    let timer = setTimeout(() => start(false), 560);
    let change = () => {
        route(parse());
        close();
        window.scrollTo(0, 0);
      },
      key = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          open("search");
        }
      };
    addEventListener("hashchange", change);
    addEventListener("keydown", key);
    return () => {
      clearTimeout(timer);
      removeEventListener("hashchange", change);
      removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("sl:" + account, JSON.stringify(d));
    } catch {
      toast("Storage is full. Changes could not be saved.");
    }
  }, [d, account]);
  useEffect(() => {
    let sync = (e) => {
      if (e.key === "sl:" + account && e.newValue) {
        let next = JSON.parse(e.newValue);
        setD((prev) => (next.savedAt > prev.savedAt ? next : prev));
      }
    };
    addEventListener("storage", sync);
    return () => removeEventListener("storage", sync);
  }, [account]);
  useEffect(() => {
    document.title =
      (pages[routes.indexOf(page)] ||
        courses[Number(id)]?.title ||
        "Learn. Share. Grow. Together.") + " | SkillLenden";
  }, [page, id]);
  return (
    <AppContext.Provider
      value={{
        page,
        id,
        arg,
        d,
        patch,
        account,
        login,
        modal,
        open,
        close,
        toast,
        reward,
        theme,
        switchTheme,
      }}
    >
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<Loader />}>
          {!page ? (
            <Landing />
          ) : page === "onboarding" ? (
            <Onboard />
          ) : (
            <Workspace />
          )}
        </Suspense>
        {intro && <Loader />}
        {modal && (
          <Suspense fallback={<Loader />}>
            <Dialogs key={modal.type} />
          </Suspense>
        )}
        {msg && (
          <div role="status" className="toast">
            <Check />
            {msg}
          </div>
        )}
      </MotionConfig>
    </AppContext.Provider>
  );
}
function Dialogs() {
  let {
    modal: { type, data },
    close,
    open,
    d,
    toast,
  } = useApp();
  if (["login", "signup", "reset"].includes(type)) return <Auth mode={type} />;
  if (type === "tour")
    return (
      <Modal cls="wide" title="Explore SkillLenden" close={close}>
        <Preview tour />
      </Modal>
    );
  if (type === "story" || type === "image")
    return (
      <Modal
        cls="wide"
        title={type === "story" ? "Example student story" : "Project view"}
        close={close}
      >
        <Media
          file={type === "story" ? "/assets/s" + data + ".mp4" : data}
          zoom={false}
        />
      </Modal>
    );
  if (type === "newsletter")
    return (
      <Modal title="Your signup is saved" close={close}>
        This local demo does not send email.
      </Modal>
    );
  if (type === "search") return <SearchDialog />;
  if (type === "share") {
    const value = data.startsWith("file:")
      ? "https://skilllenden-learn-together.humblegrove1024.chatgpt.site/" +
        (data.split("#")[1] ? "#" + data.split("#")[1] : "")
      : data;
    return (
      <Modal title="Share with a friend" close={close}>
        <input value={value} readOnly onFocus={(e) => e.target.select()} />
        <button
          className="primary"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              close();
              toast("Copied to clipboard");
            } catch {
              document.querySelector("dialog input")?.["select"]();
            }
          }}
        >
          <Copy />
          Copy
        </button>
        <a
          target="_blank"
          rel="noreferrer"
          href={
            "https://twitter.com/intent/tweet?text=" + encodeURIComponent(value)
          }
        >
          Share on X
        </a>
        <small>
          Custom posts and progress are only available on this device.
        </small>
      </Modal>
    );
  }
  if (type === "reward")
    return (
      <Modal title="Achievement unlocked" close={close} cls="celebrate">
        <div className="confetti">
          {Array.from({ length: 32 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 100) + "%",
                background: ["#37d9cd", "#ff9349", "#7751ff", "#ffcb34"][i % 4],
                animationDelay: (i % 8) * 0.09 + "s",
              }}
            />
          ))}
        </div>
        {data.label.startsWith("Matched") ? (
          <div className="linkUp success">
            <Avatar size={90} />
            <span />
            <Check />
            <span />
            <Avatar size={90} i={people.indexOf(data.label.slice(13))} />
          </div>
        ) : (
          <img src={art(3)} alt="Trophy" />
        )}
        <h2>{data.label}</h2>
        <b>
          +{data.xp} XP • Level {1 + Math.floor(d.xp / 500)}
        </b>
        <Bar n={(d.xp % 500) / 5} />
        <button
          className="primary"
          onClick={() =>
            open("share", d.name + " earned " + data.label + " on SkillLenden!")
          }
        >
          Share achievement
        </button>
      </Modal>
    );
  return <Features />;
}
function SearchDialog() {
  let { close, d } = useApp(),
    [q, set] = useState("");
  let results = [
    ...pages.map((v, i) => [v, routes[i]]),
    ...courses.map((c) => [c.title, "course/" + c.id]),
    ...skills.map((s) => [s + " mentors", "exchange/" + encodeURIComponent(s)]),
    ...people.slice(1).map((p, i) => [p, "profile/" + (i + 1)]),
    ...d.posts.map((p) => [p.text, "community/post/" + p.id]),
  ].filter(([v]) => v.toLowerCase().includes(q.toLowerCase()));
  return (
    <Modal title="Search SkillLenden" close={close}>
      <input
        autoFocus
        type="search"
        placeholder="Find courses, people or pages"
        aria-label="Search"
        value={q}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && results.length) {
            go(results[0][1]);
            close();
          }
        }}
      />
      {results.slice(0, 10).map(([label, to]) => (
        <button
          key={to}
          onClick={() => {
            go(to);
            close();
          }}
        >
          {label}
        </button>
      ))}
      {!results.length && <p>No matches. Try “React” or “Riya”.</p>}
    </Modal>
  );
}
async function derive(password, salt) {
  let enc = new TextEncoder(),
    key = await crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
  let bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: enc.encode(salt),
      iterations: 600000,
    },
    key,
    256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
function Auth({ mode }) {
  let { open, close, login } = useApp(),
    signup = mode === "signup",
    reset = mode === "reset",
    [err, error] = useState(""),
    [busy, wait] = useState(false);
  async function submit(e) {
    e.preventDefault();
    let f = new FormData(e.currentTarget),
      email = String(f.get("email")).trim().toLowerCase(),
      pass = String(f.get("password")),
      name = String(f.get("name")).trim(),
      stored = read("login:" + email, null);
    if (
      !z.email().safeParse(email).success ||
      pass.length < 8 ||
      (signup && !name)
    )
      return error(
        "Enter a valid email and a password of at least eight characters.",
      );
    if (signup && stored)
      return error("This email is already registered here. Try logging in.");
    if (!signup && !stored)
      return error("No local account for this email. Create one first.");
    wait(true);
    try {
      if (signup || reset) {
        let salt = crypto.randomUUID(),
          digest = await derive(pass, salt);
        localStorage.setItem(
          "login:" + email,
          JSON.stringify({ salt, digest }),
        );
        login(email, signup ? name : undefined);
      } else if ((await derive(pass, stored.salt)) === stored.digest)
        login(email);
      else error("That password does not match.");
    } catch {
      error("Local sign-in requires HTTPS or localhost and browser storage.");
    } finally {
      wait(false);
    }
  }
  return (
    <Modal
      title={
        signup
          ? "Create your account"
          : reset
            ? "Reset local password"
            : "Welcome back"
      }
      close={close}
    >
      <small>
        Local demo • Use a practice password.{" "}
        {reset
          ? "This device can reset any local account without email verification."
          : "Data stays in this browser."}
      </small>
      <form className="form" onSubmit={submit}>
        {signup && (
          <label>
            Full name
            <input maxLength={48} name="name" required autoComplete="name" />
          </label>
        )}
        <label>
          Email
          <input type="email" name="email" required autoComplete="email" />
        </label>
        <label>
          {reset ? "New password" : "Password"}
          <input
            name="password"
            type="password"
            minLength={8}
            required
            autoComplete={signup || reset ? "new-password" : "current-password"}
          />
        </label>
        {err && <p role="alert">{err}</p>}
        <button disabled={busy} className="primary">
          {busy
            ? "Just a moment…"
            : signup
              ? "Get Started Free"
              : reset
                ? "Reset and log in"
                : "Log in"}
        </button>
      </form>
      {mode === "login" && (
        <button className="plain" onClick={() => open("reset")}>
          Forgot password?
        </button>
      )}
      <button onClick={() => login("")}>Explore as Arman</button>
      <button
        className="plain"
        onClick={() => open(signup || reset ? "login" : "signup")}
      >
        {signup || reset ? "Back to login" : "Create a free account"}
      </button>
    </Modal>
  );
}
function Onboard() {
  let [i, set] = useState(0),
    { d, patch, reward } = useApp();
  let matches = people
    .map((_, i) => i)
    .slice(1)
    .sort((a, b) => score(d, b) - score(d, a));
  return (
    <main className="onboard panel col">
      <Bar n={((i + 1) * 100) / 7} />
      <small>Step {i + 1} of 7</small>
      <h2>
        {
          [
            "Welcome to SkillLenden",
            "Choose your interests",
            "What can you teach?",
            "What would you like to learn?",
            "Choose a weekly goal",
            "When are you free?",
            "Your first matches",
          ][i]
        }
      </h2>
      {!i ? (
        <>
          <img src={art(4)} alt="Lumi" />
          <p>
            Hi {d.name}! Let’s build your learning space. You can change every
            choice later in Settings.
          </p>
        </>
      ) : i < 4 ? (
        <SelectSkills field={["", "interests", "teach", "learn"][i]} />
      ) : i === 4 ? (
        <label>
          Hours per week • {d.goal}
          <input
            type="range"
            min="1"
            max="40"
            value={d.goal}
            onChange={(e) => patch({ goal: +e.target.value })}
          />
        </label>
      ) : i === 5 ? (
        <Choice
          options={times}
          value={d.availability}
          onChange={(availability) => patch({ availability })}
        />
      ) : (
        matches
          .slice(0, 3)
          .map((v) => (
            <Person key={v} i={v} action={<b>{score(d, v)}% match</b>} />
          ))
      )}
      <div className="row between">
        {i > 0 && <button onClick={() => set(i - 1)}>Back</button>}
        {i > 0 && i < 6 && (
          <button className="plain" onClick={() => set(i + 1)}>
            Skip
          </button>
        )}
        <button
          className="primary"
          onClick={() => {
            if (i < 6) set(i + 1);
            else {
              go("dashboard");
              if (!d.awards.includes("First steps"))
                setTimeout(() => reward("First steps", 100), 120);
            }
          }}
        >
          {i === 6 ? "Open dashboard" : "Continue"}
        </button>
      </div>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
