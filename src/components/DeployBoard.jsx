import { useState } from "react";
import LinkButtons from "./LinkButtons";
import Terminal from "./Terminal";

const FILTERS = [
  ["all", "All"],
  ["web", "Web apps"],
  ["ai", "AI"],
  ["rnd", "R&D"],
];
const PILL = { live: "", internal: "int", wip: "wip" };

export default function DeployBoard({ deployments, profile }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(() => new Set());

  const toggle = (key) =>
    setOpen((s) => {
      const n = new Set(s);
      n.has(key) ? n.delete(key) : n.add(key);
      return n;
    });

  const rows = deployments.filter((d) => filter === "all" || d.category === filter);

  return (
    <div className="board">
      <div className="bhead">
        <div>
          <b>Deployment board</b>
          <span>Everything I've built, and where it runs</span>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" className={filter === key ? "on" : ""} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <ul className="brows">
        {rows.map((d) => {
          const key = d.id ?? d.name;
          const isOpen = open.has(key);
          return (
            <li key={key} className={isOpen ? "open" : ""}>
              <button type="button" className="rbtn" aria-expanded={isOpen} onClick={() => toggle(key)}>
                <span className="n">
                  {d.name}
                  <small>{d.subtitle}</small>
                </span>
                <span className="st">{d.stack}</span>
                <span className={`pill ${PILL[d.status_kind] ?? ""}`}>
                  <i />
                  {d.status}
                </span>
                <span className="chev" aria-hidden="true" />
              </button>
              <div className="rmore">
                <p style={{ margin: "0 0 8px" }}>{d.details}</p>
                <LinkButtons links={d.links} />
              </div>
            </li>
          );
        })}
      </ul>

      <Terminal profile={profile} deployments={deployments} setFilter={setFilter} />
    </div>
  );
}
