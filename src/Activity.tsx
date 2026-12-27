import { useId, useState } from "react";
import {
  ChartColumn,
  ChartSpline,
  Check,
  Flame,
  Sparkles,
  Award,
  Layers,
  Trophy,
  Zap,
  Star,
} from "lucide-react";
import { day, Icon, stamp, useApp } from "./core";
const weekday = { weekday: "short" } as const;
const short = { month: "short", day: "numeric" } as const;
const format = (v) =>
  v >= 60 ? Math.floor(v / 60) + "h " + (v % 60) + "m" : v + " min";
export function Chart({
  data,
  len = 7,
  group = 1,
  compact = false,
}: {
  data: number[];
  len?: number;
  group?: number;
  compact?: boolean;
}) {
  const [bars, set] = useState(compact),
    [index, pick] = useState(-1),
    id = useId(),
    selected = index < 0 || index >= data.length ? data.length - 1 : index;
  const range = data.map((minutes, i) => {
    const start = new Date(Date.now() - (len - 1 - i * group) * day),
      end = new Date(Math.min(Date.now(), +start + (group - 1) * day));
    return {
      minutes,
      date:
        start.toLocaleDateString("en", short) +
        (group === 1 ? "" : " – " + end.toLocaleDateString("en", short)),
      label: start.toLocaleDateString(
        "en",
        len <= 7 ? weekday : len > 30 ? { month: "short" } : { day: "numeric" },
      ),
    };
  });
  const high = Math.max(30, Math.ceil(Math.max(...data) / 30) * 30),
    points = data.map((v, k) => [
      ((k + 0.5) * 360) / data.length,
      136 - (v * 124) / high,
    ]);
  const path = points.reduce((p, [x, y], k) => {
    if (!k) return "M" + x + "," + y;
    const [last, h] = points[k - 1];
    let m = (x + last) / 2;
    return p + " C" + m + " " + h + " " + m + " " + y + " " + x + " " + y;
  }, "");
  return (
    <div className={"activityPlot " + (compact ? "smallPlot" : "")}>
      <div className="between">
        <div aria-live="polite">
          <small>{range[selected].date}</small>
          <b>{format(data[selected])}</b>
        </div>
        {data.length > 1 && (
          <div className="row">
            <Icon
              label="Bar chart"
              aria-pressed={bars}
              onClick={() => set(true)}
            >
              <ChartColumn />
            </Icon>
            <Icon
              label="Line chart"
              aria-pressed={!bars}
              onClick={() => set(false)}
            >
              <ChartSpline />
            </Icon>
          </div>
        )}
      </div>
      <div className="graph" key={[len, bars].join()}>
        {!bars && data.length > 1 && (
          <svg
            viewBox="0 0 360 140"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={id} x2="0" y2="1">
                <stop stopColor="var(--primary)" stopOpacity=".36" />
                <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={path + "V140H" + points[0][0] + "Z"}
              fill={"url(#" + id + ")"}
            />
            <path
              className="trendLine"
              d={path}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              pathLength="1"
            />
          </svg>
        )}
        {range.map(({ minutes, date, label }, k) => (
          <button
            key={k}
            className="datum"
            aria-pressed={selected === k}
            aria-label={date + ", " + minutes + " minutes"}
            onFocus={() => pick(k)}
            onMouseEnter={() => pick(k)}
            onClick={() => pick(k)}
          >
            {bars || data.length === 1 ? (
              <i style={{ height: Math.max(1, (minutes / high) * 89) + "%" }} />
            ) : (
              <span style={{ top: points[k][1] / 1.4 + "%" }} />
            )}
            <small>{len === 365 && k % 2 === 1 ? "" : label}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
export function Heatmap() {
  const { d } = useApp(),
    [chosen, pick] = useState(167);
  const days = Array.from({ length: 168 }, (_, i) => {
    let date = new Date();
    date.setDate(date.getDate() - 167 + i);
    return {
      key: stamp(+date),
      label: date.toLocaleDateString("en", { ...short, year: "numeric" }),
      value: d.activity[stamp(+date)] || 0,
    };
  });
  return (
    <div className="calendarPlot">
      <div className="heat">
        {days.map(({ key, label, value }, i) => (
          <button
            type="button"
            key={key}
            aria-label={label + " • " + value + " min"}
            title={label + " • " + value + " min"}
            onMouseEnter={() => pick(i)}
            onFocus={() => pick(i)}
            onClick={() => pick(i)}
            aria-pressed={chosen === i}
            style={{
              background:
                "color-mix(in srgb,var(--primary) " +
                (value ? Math.min(100, 22 + value * 0.65) : 7) +
                "%,var(--surface))",
            }}
          />
        ))}
      </div>
      <div className="between">
        <small>
          {days[chosen].label} · {format(days[chosen].value)}
        </small>
        <small>
          Less <i /> <i /> <i /> More
        </small>
      </div>
    </div>
  );
}
export function Badge({ name }) {
  let C = name.includes("Quiz")
    ? Zap
    : name.includes("Course")
      ? Trophy
      : name.includes("Matched")
        ? Sparkles
        : name.includes("Design")
          ? Layers
          : name.includes("Weekly")
            ? Flame
            : name.includes("Lesson")
              ? Check
              : name.includes("Study")
                ? Award
                : Star;
  return (
    <div className="seal">
      <div>
        <C />
      </div>
    </div>
  );
}
