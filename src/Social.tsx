import { useState, useRef, useEffect } from "react";
import {
  ImagePlus,
  Braces,
  ChartColumn,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Ellipsis,
  Plus,
  Mic,
  Paperclip,
  Send,
  Video,
  MonitorUp,
  Eraser,
  CalendarPlus,
  Check,
  Bell,
  Play,
  Flame,
  Trash2,
  PenLine,
  ThumbsUp,
  Sparkles,
  X,
  Square,
  Download,
  Users,
} from "lucide-react";
import {
  useApp,
  go,
  Avatar,
  Person,
  Icon,
  Stack,
  SendForm,
  Tabs,
  Choice,
  Empty,
  Media,
  upload,
  art,
  cover,
  people,
  courses,
  offer,
  skills,
  toggle,
  events,
  stamp,
  day,
  dateName,
  useTimer,
  useSwipe,
  Arrows,
  lessons,
  streak,
} from "./core";
import { Follow, Request, Countdown, Quiz, progress } from "./Workspace";
export const seed = [
  {
    author: 1,
    kind: "Project",
    text: "I redesigned the booking flow for Wayfinder. You can now pick a trail and check the weather on the same screen. Would you keep the map visible while choosing dates? #Figma #UX",
    files: [cover(0), cover(5)],
  },
  {
    author: 2,
    kind: "Code",
    text: "A small React trick for our study group. Use a functional update when the next value depends on the previous one. #React",
    code: "const addLike = () => {\n  setLikes(count => count + 1)\n}",
  },
  {
    author: 3,
    kind: "Poll",
    text: "What should we cover at the next data lab?",
    poll: ["Cleaning a CSV", "Designing charts", "Python basics"],
  },
  {
    author: 4,
    kind: "Video",
    text: "Cutting on movement makes a change of angle much easier to follow. Here’s a short exercise to try. #Editing",
    files: ["/assets/v31.mp4"],
  },
  {
    author: 5,
    kind: "Project",
    text: "Studio series, take two. I changed the light source to soften the shadows. Which detail caught your eye?",
    files: [cover(4)],
  },
  {
    author: 6,
    kind: "Question",
    text: "How do you keep your horizon level when shooting handheld on a steep trail?",
    files: [cover(5)],
  },
  {
    author: 7,
    kind: "Resource",
    text: "I collected a short practice exercise for our Python study circle.",
    url: "#/course/2/1",
  },
  {
    author: 8,
    kind: "Achievement",
    text: "First design system finished! I finally have one component that works for all six screens. #Figma",
    files: [cover(0)],
  },
  {
    author: 9,
    kind: "Question",
    text: "How do you choose between map and forEach when rendering a list?",
  },
  {
    author: 10,
    kind: "Project",
    text: "Building a new campaign around the people behind the lens.",
    files: [cover(3)],
  },
  {
    author: 11,
    kind: "Resource",
    text: "A useful exercise for communicating with a project team. Tell your story in three images.",
    url: "#/course/5/2",
  },
].map((p, i) => ({
  ...p,
  id: "p" + i,
  topic: offer[i + 1],
  likes: [245, 115, 83, 49, 210, 89, 51, 36, 13, 71, 30][i],
  age: (i + 1) * 2 + "h ago",
}));
const replies = [
  [
    "Keep the map! I’d also show the trail length near the dates.",
    "That would save a trip back to the details page. Thanks!",
  ],
  [
    "Does this help if two updates happen in the same click?",
    "Yes. Each updater receives the result of the one before it.",
  ],
  [
    "I have a messy CSV of bike rides we can use.",
    "Bring it along. We can compare missing values with zeroes.",
  ],
  [
    "The door example made the idea click.",
    "Try it with a moving bicycle next.",
  ],
  [
    "The edge light on the ear cup looks great.",
    "That was a white card just outside the frame.",
  ],
  [
    "I switch on grid lines and check the verticals of distant trees.",
    "I’ll try both on my next hike.",
  ],
  [
    "Can we do this with dates stored as strings?",
    "Yes. Start with a copy so the raw values are safe.",
  ],
  [
    "How are you handling long labels?",
    "The parent uses auto layout and the label can wrap.",
  ],
  [
    "Use map when you need an array of elements back.",
    "That explains the empty list I kept getting.",
  ],
  [
    "I’d love to see a behind-the-scenes shot of the edit.",
    "I’ll bring the timeline to our next critique.",
  ],
  [
    "I tried this with three shots from my commute.",
    "That sounds like a good way to practice sequencing.",
  ],
];
function thread(id) {
  const k = Number(id.slice(1));
  if (!id.startsWith("p") || !replies[k]) return [];
  return replies[k].map((text, j) => ({
    id: j + 1,
    parent: j ? 1 : null,
    i: j ? k + 1 : ((k + 1) % 11) + 1,
    text,
  }));
}
function Comment({ id, parent = null, level = 0 }: any) {
  let { d, patch } = useApp(),
    [reply, set] = useState(false),
    all = d.comments[id] || thread(id);
  return (
    <div className="comments">
      {all
        .filter((c) => c.parent === parent)
        .map((c) => (
          <div key={c.id}>
            <Person i={c.i} sub={c.text} />
            {level < 3 && (
              <button
                className="plain"
                onClick={() => set(reply === c.id ? null : c.id)}
              >
                Reply
              </button>
            )}
            <Comment
              id={id}
              parent={c.id}
              level={level + 1}
              active={reply === c.id}
            />
          </div>
        ))}
      {!parent && <CommentInput id={id} parent={null} all={all} />}
      {reply && (
        <CommentInput id={id} parent={reply} all={all} done={() => set(null)} />
      )}
    </div>
  );
}
function CommentInput({ id, parent, all, done }: any) {
  let { d, patch } = useApp();
  return (
    <SendForm
      placeholder={parent ? "Write a reply" : "Add a comment"}
      send={(text) => {
        patch({
          comments: {
            ...d.comments,
            [id]: [...all, { id: Date.now(), parent, text, i: 0 }],
          },
        });
        done?.();
      }}
    />
  );
}
function Post({ p }) {
  let { d, open, patch, toast } = useApp(),
    [comments, set] = useState(false),
    [more, show] = useState(false),
    [n, slide] = useState(0),
    change = (k) => slide((n + k + p.files.length) % p.files.length),
    swipe = useSwipe(change),
    reaction = d.reactions[p.id],
    saved = d.bookmarks.includes(p.id),
    vote = d.votes[p.id];
  function react(v) {
    patch({ reactions: { ...d.reactions, [p.id]: reaction === v ? null : v } });
  }
  return (
    <article
      className="panel post col"
      onDoubleClick={(e) => {
        if (!(e.target as HTMLElement).closest("button,input,a") && !reaction)
          react("Love");
      }}
    >
      <Person
        i={p.author}
        sub={(p.age || "You") + " • " + p.topic + " • " + p.kind}
        action={
          <Icon label="Post options" onClick={() => show(!more)}>
            <Ellipsis />
          </Icon>
        }
      />
      {more && (
        <div className="wrap">
          {p.author ? (
            <>
              <Follow i={p.author} />
              <button
                onClick={() => {
                  patch({ reports: [...d.reports, p.id] });
                  toast("Report recorded locally");
                  show(false);
                }}
              >
                Report
              </button>
              <button
                onClick={() => patch({ blocked: [...d.blocked, p.author] })}
              >
                Block
              </button>
            </>
          ) : (
            <>
              <button onClick={() => open("post", p)}>Edit</button>
              <button onClick={() => open("delete", p.id)}>Delete</button>
            </>
          )}
        </div>
      )}
      <p>
        {p.text.split(/(#[a-zA-Z0-9]+)/g).map((v, i) =>
          i % 2 ? (
            <b className="hashtag" key={i}>
              {v}
            </b>
          ) : (
            v
          ),
        )}
      </p>
      {p.url && (
        <a href={p.url} target="_blank" rel="noreferrer">
          Open resource
        </a>
      )}
      {p.code && (
        <pre>
          {p.code
            .split(/(const|function|let|return|class|=>)/g)
            .map((v, i) => (i % 2 ? <strong key={i}>{v}</strong> : v))}
        </pre>
      )}
      {p.poll?.map((s, i) => (
        <button
          key={i}
          aria-pressed={vote === i}
          onClick={() => patch({ votes: { ...d.votes, [p.id]: i } })}
        >
          {s}
          {vote !== undefined
            ? " • " +
              ((p.author ? [32, 28, 14][i] : 0) + Number(vote === i)) +
              " votes"
            : ""}
        </button>
      ))}
      {!!p.files?.length && (
        <div {...swipe}>
          <Media file={p.files[n] || p.files[0]} />
          {p.files.length > 1 && (
            <div className="row between">
              <small>
                {n + 1} / {p.files.length}
              </small>
              <Arrows change={change} />
            </div>
          )}
        </div>
      )}
      <div className="wrap between reactions">
        <div className="row">
          <button
            className={"plain " + (reaction ? "liked" : "")}
            aria-label="Love post"
            onClick={() => react("Love")}
          >
            <Heart fill={reaction ? "currentColor" : "none"} />
            {(p.likes || 0) + (reaction ? 1 : 0)}
          </button>
          <Icon
            label="Helpful"
            aria-pressed={reaction === "Helpful"}
            onClick={() => react("Helpful")}
          >
            <ThumbsUp />
          </Icon>
          <button
            className="plain"
            aria-label="Comments"
            onClick={() => set(!comments)}
          >
            <MessageCircle />
            {d.comments[p.id]?.length ?? thread(p.id).length}
          </button>
        </div>
        <div className="row">
          <Icon
            label="Share"
            onClick={() =>
              open(
                "share",
                p.author
                  ? "https://skilllenden-learn-together.humblegrove1024.chatgpt.site/#/community/post/" +
                      p.id
                  : p.text +
                      " — https://skilllenden-learn-together.humblegrove1024.chatgpt.site/",
              )
            }
          >
            <Share2 />
          </Icon>
          <Icon
            label="Save post"
            aria-pressed={saved}
            onClick={() => {
              patch({ bookmarks: toggle(d.bookmarks, p.id) });
              toast(saved ? "Removed from saved posts" : "Saved post");
            }}
          >
            <Bookmark fill={saved ? "currentColor" : "none"} />
          </Icon>
        </div>
      </div>
      {comments ? (
        <Comment id={p.id} />
      ) : (
        thread(p.id).length > 0 && (
          <button className="replypeek" onClick={() => set(true)}>
            <Avatar i={thread(p.id)[0].i} size={29} />
            <span>
              <b>{people[thread(p.id)[0].i].split(" ")[0]}</b>{" "}
              {thread(p.id)[0].text}
            </span>
          </button>
        )
      )}
    </article>
  );
}
export function Community() {
  let { d, id, arg, open, patch } = useApp(),
    [tab, set] = useState(id === "feed" ? Number(arg) || 0 : 0),
    [topic, choose] = useState(
      id && id !== "post" && id !== "feed"
        ? id + (arg ? "/" + arg : "")
        : "All topics",
    ),
    all = [...d.posts, ...seed].filter((p) => !d.blocked.includes(p.author)),
    posts = all.filter(
      (p) =>
        (id !== "post" || p.id === arg) &&
        (tab !== 1 || d.following.includes(p.author)) &&
        (tab !== 3 || d.bookmarks.includes(p.id)) &&
        (topic === "All topics" || topic === p.topic),
    );
  if (tab === 2) posts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
  return (
    <div className="split feed">
      <div className="col">
        {id === "post" ? (
          <button onClick={() => go("community")}>View full community</button>
        ) : (
          <div className="studioRail">
            {seed
              .filter(
                (p) =>
                  p.files?.[0] &&
                  p.kind !== "Video" &&
                  !d.blocked.includes(p.author),
              )
              .slice(0, 5)
              .map((p, k) => (
                <button
                  key={p.id}
                  onClick={() => go("community/post/" + p.id)}
                  style={{ backgroundImage: 'url("' + p.files[0] + '")' }}
                >
                  <Avatar i={p.author} size={34} />
                  <b>
                    {
                      [
                        "Travel app",
                        "Color study",
                        "In the Alps",
                        "Prototyping",
                        "Edit suite",
                      ][k]
                    }
                  </b>
                </button>
              ))}
          </div>
        )}
        <div className="panel compose">
          <button className="row composer plain" onClick={() => open("post")}>
            <Avatar />
            Share what you’re learning…
            <PenLine />
          </button>
          <div className="row fastPost">
            {[ImagePlus, Braces, ChartColumn].map((C, i) => (
              <button
                key={i}
                onClick={() => open("post", ["Project", "Code", "Poll"][i])}
              >
                <C />
                {["Project", "Code", "Poll"][i]}
              </button>
            ))}
          </div>
        </div>
        <Tabs
          items={["For You", "Following", "Trending", "Saved"]}
          value={tab}
          onChange={(v) => {
            if (id === "post") go("community/feed/" + v);
            else set(v);
          }}
        />
        <div className="wrap">
          <Choice
            options={["All topics", ...skills]}
            value={topic}
            onChange={choose}
          />
          {topic !== "All topics" && (
            <button onClick={() => patch({ groups: toggle(d.groups, topic) })}>
              {d.groups.includes(topic) ? "Leave group" : "Join group"}
            </button>
          )}
        </div>
        {posts.map((p) => (
          <Post p={p} key={p.id} />
        ))}
        {!posts.length && <Empty>No posts here yet. Start a discussion!</Empty>}
      </div>
      <aside className="col">
        <div className="livePromo">
          <span>
            <i /> Open practice room
          </span>
          <h3>Figma prototype clinic</h3>
          <button onClick={() => go("room/demo0")}>Join session</button>
        </div>
        <div className="panel col">
          <h3>My communities</h3>
          {!d.groups.length && (
            <small>Choose a topic and join a group to add it here.</small>
          )}
          <div className="wrap">
            {d.groups.map((s) => (
              <button key={s} onClick={() => choose(s)}>
                {s}
              </button>
            ))}
          </div>
          <h3>Trending topics</h3>
          {skills.slice(0, 5).map((s) => (
            <button key={s} className="plain" onClick={() => choose(s)}>
              # {s}
            </button>
          ))}
        </div>
        <div className="panel col">
          <h3>People to follow</h3>
          {[2, 5, 6].map((i) => (
            <Person i={i} key={i} action={<Follow i={i} />} />
          ))}
        </div>
        <div className="panel col">
          <h3>
            <Flame /> {streak(d)} day streak
          </h3>
          <a href="#/achievements">Weekly challenge</a>
          <a href="#/sessions">Upcoming events</a>
        </div>
      </aside>
    </div>
  );
}
function Recorder({ send }) {
  let [rec, set] = useState(null),
    { toast } = useApp(),
    active = useRef(true);
  useEffect(
    () => () => {
      active.current = false;
    },
    [],
  );
  useEffect(
    () => () => {
      if (rec?.state === "recording") rec.stop();
    },
    [rec],
  );
  async function record() {
    if (rec) {
      rec.stop();
      set(null);
      return;
    }
    try {
      let stream = await navigator.mediaDevices.getUserMedia({ audio: true }),
        r = new MediaRecorder(stream),
        chunks = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (active.current)
          try {
            send(
              await upload(
                new File(chunks, "voice.webm", { type: r.mimeType }),
              ),
            );
          } catch (e) {
            toast(e.message);
          }
      };
      r.start();
      set(r);
    } catch {
      toast("Microphone unavailable. Check browser permissions.");
    }
  }
  return (
    <Icon
      label={rec ? "Stop and send" : "Record voice message"}
      onClick={record}
    >
      {rec ? <Square /> : <Mic />}
    </Icon>
  );
}
export function Messages() {
  let { d, patch, id, toast, open } = useApp(),
    i = Number.isInteger(+id) && +id > 0 && +id <= 12 ? +id : 1,
    group = i === 12,
    [q, set] = useState(""),
    [typing, show] = useState(false),
    list = d.chats[i] || [
      {
        from: i,
        text: group
          ? "Welcome to the design study group. Who wants feedback today?"
          : "Hi! Would you like to practice " +
            offer[i] +
            " together this week?",
      },
    ],
    last = useRef<HTMLDivElement>(null);
  let send = (message) => {
    patch({ chats: { ...d.chats, [i]: [...list, message] } });
    show(true);
    setTimeout(() => {
      show(false);
      patch((s) => ({
        chats: {
          ...s.chats,
          [i]: [
            ...(s.chats[i] || []),
            {
              from: i,
              text: "Thanks for sharing! Let’s compare notes in a practice session.",
            },
          ],
        },
      }));
    }, 1700);
  };
  useEffect(() => {
    if (last.current) last.current.scrollTop = last.current.scrollHeight;
  }, [list.length, typing]);
  return (
    <div className="chatgrid conversations">
      <aside className="panel col">
        <input
          type="search"
          value={q}
          onChange={(e) => set(e.target.value)}
          placeholder="Search people or history"
        />
        <div className="chatPeople">
          {[...people.slice(1), "Design group"]
            .map((p, k) => [p, k + 1])
            .filter(
              ([p, k]: any) =>
                p.toLowerCase().includes(q.toLowerCase()) ||
                d.chats[k]?.some((m) =>
                  m.text?.toLowerCase().includes(q.toLowerCase()),
                ),
            )
            .map(([p, k]: any) => (
              <button
                key={k}
                aria-pressed={i === k}
                onClick={() => go("messages/" + k)}
              >
                {k === 12 ? <Users /> : <Avatar i={k} size={31} />}
                <span>
                  {p}
                  <small>
                    {d.chats[k]?.at(-1)?.text ||
                      (k === 12 ? "Group chat" : offer[k])}
                  </small>
                </span>
              </button>
            ))}
          <small className="noChat">No matches. Try another name.</small>
        </div>
      </aside>
      <div className="panel col">
        <div className="row between">
          {group ? (
            <b>Design group</b>
          ) : (
            <Person i={i} sub="Online • Simulated chat" />
          )}
          <Icon
            label="Schedule session"
            onClick={() => open("schedule", group ? 1 : i)}
          >
            <CalendarPlus />
          </Icon>
        </div>
        <div className="chatlog" ref={last}>
          {list.map((m, k) => (
            <div key={k} className={m.from ? "bubble" : "bubble mine"}>
              {m.text}
              {m.file && <Media file={m.file} />}
              <small>
                {m.from ? "Demo peer" : "Read ✓✓"}{" "}
                <button
                  className="plain"
                  aria-label="React"
                  onClick={() =>
                    patch({
                      chats: {
                        ...d.chats,
                        [i]: list.map((x, j) =>
                          j === k ? { ...x, liked: !x.liked } : x,
                        ),
                      },
                    })
                  }
                >
                  {m.liked ? "♥" : "♡"}
                </button>
              </small>
            </div>
          ))}
          {typing && <small>Typing…</small>}
        </div>
        {!group && <Request i={i} />}
        <SendForm send={(text) => send({ text })} />
        <div className="row">
          <label className="upload">
            <Paperclip />
            Attach file
            <input
              type="file"
              onChange={async (e) => {
                if (e.target.files[0])
                  try {
                    send({ file: await upload(e.target.files[0]) });
                  } catch (e) {
                    toast(e.message);
                  }
              }}
            />
          </label>
          <Recorder send={(file) => send({ file })} />
        </div>
      </div>
    </div>
  );
}
const prompts = [
  "Explain this simply",
  "Quiz me",
  "Create a roadmap",
  "Help me debug",
  "Summarize my notes",
  "Give me a challenge",
  "Make flashcards",
];
function Typed({ text }) {
  let [n, set] = useState(
    matchMedia("(prefers-reduced-motion:reduce)").matches ? text.length : 0,
  );
  useTimer(22, () => set((t) => t + 4), n < text.length);
  return <>{text.slice(0, n)}</>;
}
function Answer({ m, last }) {
  let [flip, set] = useState(false);
  return (
    <div className="bubble">
      {last ? <Typed text={m.answer} /> : m.answer}
      {m.kind === 1 && <Quiz i={m.i} j={m.j} />}
      {m.kind === 6 && (
        <button onClick={() => set(!flip)}>
          {lessons[m.i][m.j][flip ? 1 : 0]} • Flip
        </button>
      )}
    </div>
  );
}
export function Tutor({ compact = false }: { compact?: boolean }) {
  let { d, id, arg, page, patch, toast, close } = useApp(),
    [i, set] = useState(page === "course" && courses[+id] ? +id : 0),
    j =
      page === "course" && arg !== undefined && lessons[i][+arg]
        ? +arg
        : Math.max(
            0,
            [0, 1, 2].findIndex((k) => !d.done.includes(i + "-" + k)),
          ),
    [n, select] = useState(0),
    [q, write] = useState(""),
    [thinking, wait] = useState(false),
    [file, attach] = useState(null),
    log = useRef<HTMLDivElement>(null),
    messages = d.conversations[n] || [],
    lesson = lessons[i][j];
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages.length, thinking]);
  async function ask(text) {
    if (!text.trim() || thinking) return;
    let kind = prompts.indexOf(text);
    if (kind < 0)
      kind = [
        /explain/,
        /quiz/,
        /plan|roadmap/,
        /bug|code|error/,
        /summari/,
        /challenge|exercise/,
        /flash/,
      ].findIndex((r) => r.test(text.toLowerCase()));
    let notes = Object.entries(d.notes)
      .filter(([k]) => k.startsWith(i + "-"))
      .flatMap(([k, v]: any) => v.map((o) => o.text))
      .join(". ");
    if (file?.type?.startsWith("text")) {
      let blob = await import("idb-keyval").then((m) => m.get(file.id));
      notes = await blob.text();
    }
    let answer =
      [
        lesson[1],
        "Try this quick check.",
        lessons[i].map(([s], k) => "Day " + (k + 1) + " • " + s).join("\n") +
          "\nDay 4 • Share your project for feedback.",
        /useState|react|set[A-Z]/i.test(text)
          ? "React state updates appear on the next render. Try a functional update like setCount(n => n + 1)."
          : "Reduce the problem to one failing input. Log the expected and actual types, then check the first line where the values diverge.",
        notes
          ? "Key points from your notes • " +
            notes
              .split(/[.\n]/)
              .filter(Boolean)
              .slice(0, 3)
              .join(". ")
              .slice(0, 650)
          : "There are no text notes for this course yet. Add a note in a lesson or attach a .txt file.",
        lesson[2],
        "Tap to reveal the answer.",
      ][kind] ||
      "I can guide you through " +
        lesson[0] +
        ". " +
        lesson[1] +
        " Try “Quiz me” or “Create a roadmap”.";
    let msg = { text, kind, answer, file, i, j };
    write("");
    attach(null);
    wait(true);
    setTimeout(() => {
      patch((s) => ({
        conversations: s.conversations.map((a, k) =>
          k === n ? [...a, msg] : a,
        ),
      }));
      wait(false);
    }, 500);
  }
  function voice() {
    let Speech =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!Speech) return toast("Voice input is unavailable in this browser.");
    let r = new Speech();
    r.onresult = (e) => write(e.results[0][0].transcript);
    r.onerror = () => toast("Voice input unavailable. Check permissions.");
    r.start();
  }
  return (
    <div className={compact ? "col" : "chatgrid tutor"}>
      <div className={compact ? "col" : "panel col"}>
        <img width="96" src={art(4)} alt="Lumi" />
        <h3>Hi, I’m Lumi.</h3>
        <small>
          Interactive demo • Scripted lesson help. Attachments stay local. I can
          read plain text only.
        </small>
        <Choice
          options={courses.map((c) => c.title)}
          value={courses[i].title}
          onChange={(s) => set(courses.findIndex((c) => c.title === s))}
        />
        <small>{lesson[0]}</small>
        {!compact && (
          <>
            <button
              onClick={() => {
                patch({ conversations: [[], ...d.conversations] });
                select(0);
              }}
              disabled={thinking}
            >
              New chat
            </button>
            {d.conversations.map((arr, k) => (
              <button aria-pressed={k === n} key={k} onClick={() => select(k)}>
                {arr[0]?.text.slice(0, 32) || "New conversation"}
              </button>
            ))}
          </>
        )}
      </div>
      <div className={compact ? "col" : "panel col"}>
        <div ref={log} className="chatlog">
          {!messages.length && (
            <p>
              Choose a topic and ask for a practice exercise, a quiz or a study
              plan.
            </p>
          )}
          {messages.map((m, k) => (
            <div key={k}>
              <div className="bubble mine">
                {m.text}
                {m.file && <Media file={m.file} zoom={false} />}
              </div>
              <Answer m={m} last={k === messages.length - 1} />
            </div>
          ))}
          {thinking && <small>Thinking…</small>}
        </div>
        <div className="wrap">
          {prompts.map((s) => (
            <button className="mini" key={s} onClick={() => ask(s)}>
              {s}
            </button>
          ))}
        </div>
        {file && <small>{file.name}</small>}
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            ask(q);
          }}
        >
          <input
            value={q}
            placeholder="Ask Lumi…"
            onChange={(e) => write(e.target.value)}
          />
          <button className="primary" aria-label="Send">
            <Send />
          </button>
        </form>
        <div className="row">
          <Icon label="Voice input" onClick={voice}>
            <Mic />
          </Icon>
          <label className="upload">
            <Paperclip />
            Attach
            <input
              type="file"
              accept="image/*,.txt,.pdf,.md"
              onChange={async (e) => {
                try {
                  attach(await upload(e.target.files[0]));
                } catch (e) {
                  toast(e.message);
                }
              }}
            />
          </label>
          {compact && (
            <button
              onClick={() => {
                close();
                go("tutor");
              }}
            >
              Full workspace
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
export function Sessions() {
  let { page, id, d, patch, open, toast } = useApp(),
    initial =
      page === "calendar" && /^\d{4}-\d{2}-\d{2}$/.test(id)
        ? new Date(id + "T12:00:00")
        : null,
    today = new Date(),
    [date, choose] = useState(initial && !isNaN(+initial) ? id : ""),
    [month, move] = useState(
      date
        ? (initial.getFullYear() - today.getFullYear()) * 12 +
            initial.getMonth() -
            today.getMonth()
        : 0,
    ),
    first = new Date();
  first.setDate(1);
  first.setMonth(first.getMonth() + month);
  let all = events(d),
    shown = all.filter((s) => !date || stamp(s.time) === date);
  return (
    <div className="col gap">
      <div className="wrap">
        <button className="primary" onClick={() => open("schedule")}>
          <CalendarPlus />
          Schedule session
        </button>
        <button
          onClick={() => go(page === "calendar" ? "sessions" : "calendar")}
        >
          {page === "calendar" ? "All sessions" : "Open calendar"}
        </button>
      </div>
      {page === "calendar" && (
        <div className="panel col">
          <div className="row between">
            <h3>
              {first.toLocaleString("en", { month: "long", year: "numeric" })}
            </h3>
            <Arrows
              change={(k) => {
                move(month + k);
                choose("");
              }}
            />
          </div>
          <div className="calendar">
            {"SMTWTFS".split("").map((v, i) => (
              <b key={i}>{v}</b>
            ))}
            {Array.from({ length: first.getDay() }, (_, i) => (
              <span key={i} />
            ))}
            {Array.from(
              {
                length: new Date(
                  first.getFullYear(),
                  first.getMonth() + 1,
                  0,
                ).getDate(),
              },
              (_, i) => {
                let k = stamp(
                  +new Date(first.getFullYear(), first.getMonth(), i + 1),
                );
                return (
                  <button
                    className={
                      all.some((s) => stamp(s.time) === k) ? "marked" : ""
                    }
                    key={k}
                    aria-pressed={date === k}
                    onClick={() => choose(k === date ? "" : k)}
                  >
                    {i + 1}
                  </button>
                );
              },
            )}
          </div>
          <button className="plain" onClick={() => choose("")}>
            View all dates
          </button>
        </div>
      )}
      <div className="duo">
        {shown.map((s) => (
          <div className="panel col appointment" key={s.id}>
            <div className="calDate">
              <b>{new Date(s.time).getDate()}</b>{" "}
              {new Date(s.time).toLocaleDateString("en", { month: "short" })}
            </div>
            <div className="row between">
              <span className="chip">
                <Countdown s={s} />
              </span>
              <small>{s.live ? "Open practice room" : dateName(s.time)}</small>
            </div>
            <h3>{s.title}</h3>
            <Person
              i={s.host}
              sub={s.peer ? "With " + people[s.peer] : "Host"}
            />
            <details>
              <summary>Participants</summary>
              {(s.peer ? [0, s.peer] : [1, 2, 4, 9]).map((i) => (
                <Person i={i} key={i} />
              ))}
            </details>
            {!s.peer && <Stack />}
            <div className="wrap">
              <button className="primary" onClick={() => go("room/" + s.id)}>
                {s.live ||
                (s.time <= Date.now() && Date.now() - s.time < 3600000)
                  ? "Join session"
                  : "Open practice room"}
              </button>
              <Icon
                label="Set local reminder"
                aria-pressed={d.reminders.includes(s.id)}
                onClick={() => {
                  let off = d.reminders.includes(s.id),
                    note =
                      "Reminder • " +
                      s.title +
                      " " +
                      (s.live ? "Open practice room" : dateName(s.time)),
                    ix = d.notifications.indexOf(note);
                  patch({
                    reminders: toggle(d.reminders, s.id),
                    notifications: off
                      ? d.notifications.filter((v) => v !== note)
                      : [note, ...d.notifications],
                    read:
                      off && ix >= d.notifications.length - d.read
                        ? Math.max(0, d.read - 1)
                        : d.read,
                  });
                  toast(off ? "Reminder removed" : "Added to notifications");
                }}
              >
                <Bell />
              </Icon>
              {!s.live && (
                <a
                  download="session.ics"
                  aria-label="Download calendar event"
                  href={
                    "data:text/calendar;charset=utf-8," +
                    encodeURIComponent(
                      "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:" +
                        s.id +
                        "@skilllenden\r\nDTSTART:" +
                        new Date(s.time)
                          .toISOString()
                          .replace(/[-:]/g, "")
                          .slice(0, 15) +
                        "Z\r\nDURATION:PT1H\r\nSUMMARY:" +
                        s.title +
                        "\r\nEND:VEVENT\r\nEND:VCALENDAR",
                    )
                  }
                >
                  <Download />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      {!shown.length && <Empty>No sessions on this date.</Empty>}
    </div>
  );
}
export function Room() {
  let { d, id, patch, open, toast } = useApp(),
    session = events(d).find((s) => s.id === id),
    [tab, change] = useState(0),
    [stream, set] = useState<MediaStream>(null),
    video = useRef<HTMLVideoElement>(null),
    board = useRef<HTMLCanvasElement>(null),
    drawing = useRef(false),
    messages = d.threads[id] || [];
  useEffect(() => {
    if (video.current) video.current.srcObject = stream;
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, [stream]);
  useEffect(() => {
    if (board.current && d.boards[id]) {
      let im = new Image();
      im.onload = () => board.current?.getContext("2d").drawImage(im, 0, 0);
      im.src = d.boards[id];
    }
  }, [tab, id, d.boards]);
  async function share(cam) {
    try {
      set(
        cam
          ? await navigator.mediaDevices.getUserMedia({
              video: true,
              audio: true,
            })
          : await navigator.mediaDevices.getDisplayMedia({ video: true }),
      );
    } catch {
      toast("Capture unavailable. Check browser permissions.");
    }
  }
  function draw(e) {
    let el = board.current,
      b = el.getBoundingClientRect(),
      ctx = el.getContext("2d"),
      x = ((e.clientX - b.left) * el.width) / b.width,
      y = ((e.clientY - b.top) * el.height) / b.height;
    if (e.type === "pointerdown") {
      el.setPointerCapture(e.pointerId);
      drawing.current = true;
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (drawing.current) {
      ctx.strokeStyle = "#5845f5";
      ctx.lineWidth = 4;
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  }
  if (!session) return <Empty>Session unavailable</Empty>;
  return (
    <div className="col gap">
      <h1>{session.title}</h1>
      <small>
        Practice room • Camera and screen stay on this device. Open this room in
        a second tab to share chat, notes and drawings locally.
      </small>
      <div className="duo">
        <div className="col">
          <div className="meeting">
            {stream ? (
              <video ref={video} autoPlay muted playsInline />
            ) : (
              <Avatar i={session.host} size={112} />
            )}
          </div>
          <div className="wrap">
            <button onClick={() => share(true)}>
              <Video />
              Camera
            </button>
            <button onClick={() => share(false)}>
              <MonitorUp />
              Share screen
            </button>
            {stream && <button onClick={() => set(null)}>Stop capture</button>}
            <button
              onClick={() => {
                set(null);
                open("feedback", id);
              }}
            >
              Leave
            </button>
          </div>
        </div>
        <div className="panel col">
          <Tabs
            items={["Chat", "Whiteboard", "Notes"]}
            value={tab}
            onChange={change}
          />
          {tab === 0 ? (
            <>
              <div className="chatlog">
                <p>Welcome! What would you like to practice?</p>
                {messages.map((m, k) => (
                  <div key={k} className="bubble">
                    {m}
                  </div>
                ))}
              </div>
              <SendForm
                send={(text) =>
                  patch({
                    threads: { ...d.threads, [id]: [...messages, text] },
                  })
                }
              />
            </>
          ) : tab === 1 ? (
            <>
              <canvas
                aria-label="Whiteboard"
                width="700"
                height="440"
                ref={board}
                onPointerDown={draw}
                onPointerMove={draw}
                onPointerUp={() => {
                  drawing.current = false;
                  patch({
                    boards: { ...d.boards, [id]: board.current.toDataURL() },
                  });
                }}
              />
              <button
                onClick={() => {
                  board.current.getContext("2d").clearRect(0, 0, 700, 440);
                  patch({ boards: { ...d.boards, [id]: null } });
                }}
              >
                Clear
              </button>
            </>
          ) : (
            <textarea
              rows={12}
              placeholder="Session notes"
              value={d.collab[id] || ""}
              onChange={(e) =>
                patch({ collab: { ...d.collab, [id]: e.target.value } })
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
