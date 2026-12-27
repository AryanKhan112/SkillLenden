import { useState } from "react";
import {
  Modal,
  useApp,
  SelectSkills,
  Person,
  Choice,
  skills,
  people,
  courses,
  go,
  stamp,
  toggle,
  upload,
  dateName,
  Empty,
} from "./core";
import { Tutor } from "./Social";
export default function Features() {
  let {
      modal: { type, data },
      d,
      patch,
      close,
      toast,
      open,
    } = useApp(),
    editing = type === "editList",
    list = editing ? d.lists[data] : null,
    [ids, choose] = useState(
      list?.ids || (typeof data === "number" ? [data] : []),
    ),
    [rating, set] = useState(5);
  function save(obj, msg = "Saved") {
    patch(obj);
    close();
    toast(msg);
  }
  function wrap(title, body) {
    return (
      <Modal title={title} close={close}>
        {body}
      </Modal>
    );
  }
  if (type === "lumi")
    return (
      <Modal title="Lumi • AI Tutor" cls="drawer" close={close}>
        <Tutor compact />
      </Modal>
    );
  if (type === "post") return <Composer />;
  if (type === "delete")
    return wrap(
      "Delete this post?",
      <button
        onClick={() =>
          save({ posts: d.posts.filter((p) => p.id !== data) }, "Post deleted")
        }
      >
        Delete permanently
      </button>,
    );
  if (type === "skills")
    return wrap(
      "Edit skills",
      <>
        <h3>I can teach</h3>
        <SelectSkills field="teach" />
        <h3>I want to learn</h3>
        <SelectSkills field="learn" />
        <button className="primary" onClick={close}>
          Done
        </button>
      </>,
    );
  if (type === "people")
    return wrap(
      "Connections",
      data.length ? (
        data.map((i) => <Person i={i} key={i} />)
      ) : (
        <Empty>No connections yet.</Empty>
      ),
    );
  if (type === "log")
    return wrap(
      "Log practice",
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          let n = +e.currentTarget.querySelector("input").value;
          save(
            {
              activity: {
                ...d.activity,
                [stamp()]: (d.activity[stamp()] || 0) + n,
              },
            },
            "Practice logged",
          );
        }}
      >
        <label>
          Minutes studied today
          <input type="number" min={1} max={720} required />
        </label>
        <button className="primary">Save minutes</button>
      </form>,
    );
  if (type === "feedback")
    return wrap(
      "How was your session?",
      <>
        <label>
          Rating • {rating} out of 5
          <input
            type="range"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        <button
          className="primary"
          onClick={() => {
            save(
              { feedback: { ...d.feedback, [data]: rating } },
              "Feedback saved",
            );
            go("sessions");
          }}
        >
          Finish session
        </button>
      </>,
    );
  if (type === "schedule")
    return wrap(
      "Schedule a session",
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          let f = new FormData(e.currentTarget),
            time = +new Date(String(f.get("time"))),
            title = String(f.get("name")).trim();
          if (!title) return toast("Add a session name");
          if (!Number.isFinite(time) || time <= Date.now())
            return toast("Choose a future date and time");
          save(
            {
              sessions: [
                ...d.sessions,
                {
                  id: "s" + Date.now(),
                  time,
                  title,
                  host: 0,
                  peer: +f.get("peer"),
                },
              ],
              notifications: [
                title + " • " + dateName(time),
                ...d.notifications,
              ],
            },
            "Scheduled locally",
          );
          go("calendar/" + stamp(time));
        }}
      >
        <label>
          Session title
          <input
            name="name"
            required
            pattern=".*\S.*"
            maxLength={85}
            placeholder="Portfolio review"
          />
        </label>
        <label>
          With
          <select name="peer" defaultValue={data || 1}>
            {people.slice(1).map((s, i) => (
              <option key={s} value={i + 1}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Local date and time
          <input
            type="datetime-local"
            name="time"
            min={new Date(
              Date.now() + 60000 - new Date().getTimezoneOffset() * 60000,
            )
              .toISOString()
              .slice(0, 16)}
            required
          />
        </label>
        <small>Practice session • No external invitations are sent.</small>
        <button className="primary">Add to calendar</button>
      </form>,
    );
  return wrap(
    editing ? "Edit playlist" : "Add to playlist",
    <>
      {!editing &&
        typeof data === "number" &&
        d.lists.map((l, i) => (
          <button
            key={i}
            onClick={() =>
              save({
                lists: d.lists.map((v, j) =>
                  i === j ? { ...v, ids: toggle(v.ids, data) } : v,
                ),
              })
            }
          >
            {l.ids.includes(data) ? "Remove from " : "Add to "}
            {l.name}
          </button>
        ))}
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          let name = e.currentTarget.querySelector("input").value.trim();
          if (!name) return;
          let item = { name, ids };
          save(
            {
              lists: editing
                ? d.lists.map((v, i) => (i === data ? item : v))
                : [...d.lists, item],
            },
            "Playlist saved",
          );
        }}
      >
        <label>
          {editing ? "Name" : "Create a playlist"}
          <input
            required
            defaultValue={list?.name}
            placeholder="Weekend study"
            maxLength={50}
          />
        </label>
        {courses.map((c) => (
          <button
            type="button"
            key={c.id}
            aria-pressed={ids.includes(c.id)}
            onClick={() => choose(toggle(ids, c.id))}
          >
            {ids.includes(c.id) ? "✓ " : ""}
            {c.title}
          </button>
        ))}
        <button className="primary">Save playlist</button>
      </form>
      {editing && (
        <button
          onClick={() => {
            save(
              { lists: d.lists.filter((_, i) => i !== data) },
              "Playlist deleted",
            );
            go("playlists");
          }}
        >
          Delete playlist
        </button>
      )}
    </>,
  );
}
function Composer() {
  let {
      modal: { data },
      d,
      patch,
      close,
      toast,
    } = useApp(),
    old = data?.id ? data : null,
    [kind, set] = useState(old?.kind || (!old && data) || "Post"),
    [topic, choose] = useState(old?.topic || skills[0]),
    [text, write] = useState(old?.text || ""),
    [files, add] = useState(old?.files || []),
    [err, error] = useState(""),
    [busy, wait] = useState(false);
  async function select(list) {
    wait(true);
    error("");
    try {
      let uploaded = await Promise.all(
        Array.from(list)
          .slice(0, 6)
          .map((v: File) => upload(v)),
      );
      add([...files, ...uploaded].slice(0, 6));
    } catch (e) {
      error(e.message);
    } finally {
      wait(false);
    }
  }
  let term = text.match(/(?:^|\s)([@#][^\s]*)$/)?.[1];
  function submit(e) {
    e.preventDefault();
    let f = new FormData(e.currentTarget),
      poll = String(f.get("poll") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      url = String(f.get("url") || "");
    if (!text.trim()) return error("Add a description.");
    if (kind === "Poll" && poll.length < 2)
      return error("Add two or more comma-separated choices.");
    if (kind === "Resource" && !/^https?:\/\//.test(url))
      return error("Enter a link starting with https:// or http://");
    let post = {
      kind,
      topic,
      text,
      files,
      id: old?.id || "m" + Date.now(),
      author: 0,
      poll: kind === "Poll" ? poll : null,
      code: f.get("code"),
      url,
    };
    patch({
      posts: old
        ? d.posts.map((p) => (p.id === old.id ? post : p))
        : [post, ...d.posts],
    });
    close();
    go("community/post/" + post.id);
    toast(old ? "Changes saved" : "Published locally");
  }
  return (
    <Modal title={old ? "Edit post" : "Create post"} close={close}>
      <form
        className="form"
        onSubmit={submit}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          select(e.dataTransfer.files);
        }}
      >
        <div className="wrap">
          <Choice
            options={[
              "Post",
              "Project",
              "Question",
              "Resource",
              "Code",
              "Poll",
              "Achievement",
            ]}
            value={kind}
            onChange={set}
          />
          <Choice options={skills} value={topic} onChange={choose} />
        </div>
        <textarea
          required
          placeholder="What would you like to share?"
          maxLength={4000}
          value={text}
          onChange={(e) => write(e.target.value)}
        />
        {term && (
          <div className="wrap">
            {(term[0] === "@" ? people.slice(1) : skills)
              .filter((s) =>
                s.toLowerCase().startsWith(term.slice(1).toLowerCase()),
              )
              .slice(0, 4)
              .map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() =>
                    write(text.slice(0, -term.length) + term[0] + s + " ")
                  }
                >
                  {s}
                </button>
              ))}
          </div>
        )}
        {kind === "Code" && (
          <textarea
            required
            name="code"
            defaultValue={old?.code}
            placeholder="Paste a code snippet"
          />
        )}
        {kind === "Poll" && (
          <input
            required
            name="poll"
            defaultValue={old?.poll?.join(", ")}
            placeholder="Choice A, Choice B"
          />
        )}
        {kind === "Resource" && (
          <input
            required
            type="url"
            name="url"
            defaultValue={old?.url}
            placeholder="https://"
          />
        )}
        <label className="drop">
          Drop photos or videos, or choose files
          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={(e) => select(e.target.files)}
          />
        </label>
        {files.map((f, i) => (
          <button
            key={i}
            type="button"
            onClick={() => add(files.filter((_, k) => k !== i))}
          >
            Remove {f.name}
          </button>
        ))}
        {err && <p role="alert">{err}</p>}
        <button className="primary" disabled={busy}>
          {busy ? "Preparing media…" : old ? "Save changes" : "Publish post"}
        </button>
      </form>
    </Modal>
  );
}
