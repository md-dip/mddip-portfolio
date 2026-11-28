import { useEffect, useRef, useState } from "react";
import { copyText, scrollToId } from "../lib/util";

const INTRO = { intro: true };

export default function Terminal({ profile, deployments, setFilter }) {
  const [lines, setLines] = useState([INTRO]);
  const [value, setValue] = useState("");
  const history = useRef([]);
  const hIndex = useRef(0);
  const out = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    if (out.current) out.current.scrollTop = out.current.scrollHeight;
  }, [lines]);

  const print = (text, cls = "") => setLines((l) => [...l, { text, cls }]);

  const commands = {
    help: () => print("whoami  projects  ai  stack  research  contact  hire  clear", "hl"),
    whoami: () => print(`${profile.name}, ${profile.role} at ${profile.company}, Dhaka. ${profile.studied} 2026.`),
    projects: () => {
      setFilter("all");
      print(deployments.map((d) => `• ${d.name}  [${d.status}]`).join("\n"));
    },
    ai: () => {
      setFilter("ai");
      print("Filtered the board to AI work.", "ok");
    },
    stack: () =>
      print(
        "Frontend: React, Next.js, TypeScript, Tailwind\nBackend:  Laravel, Node.js, PostgreSQL, Supabase\nDevOps:   Linux, Nginx, Docker, Cloudflare\nAI:       PyTorch, CNN/GNN, YOLO, RAG"
      ),
    research: () => {
      print("Opening research…", "dim");
      scrollToId("research");
    },
    contact: async () => {
      const ok = await copyText(profile.email);
      print(ok ? `Email copied: ${profile.email}` : profile.email, "ok");
    },
    hire: () => {
      print("Great choice. Taking you to contact…", "ok");
      setTimeout(() => scrollToId("contact"), 500);
    },
    sudo: () => print("Nice try. Permission granted only after an interview.", "rd"),
    clear: () => setLines([]),
  };

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.current.push(cmd);
    hIndex.current = history.current.length;
    print(`$ ${cmd}`, "dim");
    const key = cmd.split(/\s+/)[0];
    (commands[key] || (() => print(`command not found: ${key}. Type help.`, "rd")))();
  };

  const onKeyDown = (e) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      hIndex.current = Math.max(0, hIndex.current - 1);
      setValue(h[hIndex.current]);
    } else if (e.key === "ArrowDown") {
      hIndex.current = Math.min(h.length, hIndex.current + 1);
      setValue(h[hIndex.current] || "");
    }
  };

  const Cmd = ({ c }) => (
    <button type="button" className="cmd" onClick={() => { run(c); input.current?.focus({ preventScroll: true }); }}>
      {c}
    </button>
  );

  return (
    <div className="term2">
      <div className="tout" ref={out} aria-live="polite">
        {lines.map((l, i) =>
          l.intro ? (
            <div key={i} className="dim">
              Type a command and press Enter. Try <Cmd c="help" />, <Cmd c="projects" /> or <Cmd c="hire" />.
            </div>
          ) : (
            <div key={i} className={l.cls}>{l.text}</div>
          )
        )}
      </div>
      <form
        className="tin"
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
      >
        <label htmlFor="tcmd" className="p">dip@portfolio:~$</label>
        <input
          id="tcmd"
          ref={input}
          spellCheck="false"
          placeholder="help"
          aria-label="Terminal command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </form>
    </div>
  );
}
