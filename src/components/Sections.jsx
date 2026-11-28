import { useEffect, useRef } from "react";
import { Icon } from "./Icons";
import LinkButtons from "./LinkButtons";
import ProjectArt from "./ProjectArt";
import { copyText, prefersReducedMotion, safeUrl } from "../lib/util";

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#top">MD.DIP<b>.</b></a>
        <nav aria-label="Main">
          <a href="#about">(About)</a>
          <a href="#work">(Experience)</a>
          <a href="#projects">(Projects)</a>
          <a href="#research">(Research)</a>
        </nav>
        <a className="btn white" href="#contact" style={{ minHeight: 42, padding: "0 20px" }}>Hire me</a>
      </div>
    </header>
  );
}

export function About({ profile }) {
  return (
    <section className="band aboutband" id="about">
      <div className="wrap">
        <div className="about">
          <h2>From first meeting to live link</h2>
          <div className="aboutcard">
            {(profile.about || []).map((p, i) => (
              <p className="lede" key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Experience timeline with a roadmap line that draws itself as you scroll. */
export function Experience({ experiences, education }) {
  const tl = useRef(null);
  const fill = useRef(null);

  useEffect(() => {
    const root = tl.current;
    if (!root) return;
    const items = [...root.querySelectorAll(".tl-item")];
    if (prefersReducedMotion()) {
      fill.current.style.height = "100%";
      items.forEach((i) => i.classList.add("on"));
      return;
    }
    const update = () => {
      const r = root.getBoundingClientRect();
      const mark = window.innerHeight * 0.6;
      const h = root.clientHeight - 48;
      const p = Math.max(0, Math.min(1, (mark - r.top - 24) / h));
      fill.current.style.height = `${p * 100}%`;
      items.forEach((it) => {
        const n = it.querySelector(".node").getBoundingClientRect();
        it.classList.toggle("on", n.top + 24 < mark);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [experiences]);

  return (
    <section className="band" id="work">
      <div className="wrap">
        <h2>Experience &amp; Education</h2>
        <p className="lede">Where I've worked, researched and taught.</p>

        <div className="tl" ref={tl}>
          <div className="tl-rail" aria-hidden="true"><div className="tl-fill" ref={fill} /></div>
          <ol className="tl-list">
            {experiences.map((j) => (
              <li className="tl-item" key={j.id ?? j.title}>
                <div className="node" aria-hidden="true"><Icon name={j.icon} /></div>
                <article className="tcard">
                  <div className="pills">
                    <span className="pill2"><Icon name={j.icon} />{j.type}</span>
                    <span className="pill2 ghost"><Icon name="cal" />{j.period}</span>
                  </div>
                  <h3>{j.title}</h3>
                  <div className="org">{j.org}</div>
                  <div className="loc">{j.location}</div>
                  {j.summary && <p className="desc">{j.summary}</p>}
                  {j.bullets?.length > 0 && (
                    <ul>{j.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
                  )}
                  <LinkButtons links={j.links} />
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className="edu-head">
          <span className="ico" aria-hidden="true"><Icon name="cap" /></span>
          <h3>Education</h3>
        </div>
        <ul className="edu-list">
          {education.map((e) => (
            <li key={e.id ?? e.degree}>
              <div><b>{e.degree}</b><span>{e.institution}</span></div>
              <div className="pills"><span className="pill2 ghost">{e.period}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Projects({ projects }) {
  return (
    <section className="band" id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <p className="lede">Products I've designed, built and shipped end to end.</p>
        <div className="pgrid">
          {projects.map((p) => (
            <article className="proj" key={p.id ?? p.name}>
              <div className="thumb" aria-hidden={p.screenshot ? undefined : "true"}>
                {p.badge && <span className="badge">{p.badge}</span>}
                {p.screenshot ? (
                  <div className="bframe">
                    <div className="bbar"><i /><i /><i /></div>
                    <img src={safeUrl(p.screenshot)} alt={`${p.name} website screenshot`} loading="lazy" />
                  </div>
                ) : (
                  <ProjectArt name={p.art} />
                )}
              </div>
              <span className="kind">{p.kind}</span>
              <h3>
                {p.name}
                {p.badge && <> <small className="tword">{p.badge.replace("BSc ", "")}</small></>}
              </h3>
              <p>{p.description}</p>
              <ul className="tags">{(p.tags || []).map((t) => <li key={t}>{t}</li>)}</ul>
              <LinkButtons links={p.links} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Research({ papers }) {
  return (
    <section className="band research" id="research">
      <div className="wrap">
        <h2>Research</h2>
        <p className="lede">
          Deep learning where accuracy matters: finding cancer in tissue slides and spotting small people and vehicles in drone footage.
        </p>
        <div className="papers">
          {papers.map((p) => (
            <article className={`paper${p.pending ? " pending" : ""}`} key={p.id ?? p.title}>
              <span className="venue">{p.venue}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack({ groups }) {
  return (
    <section className="band" id="skills">
      <div className="wrap">
        <h2>Stack</h2>
        <div className="skills">
          {groups.map((g) => (
            <div key={g.id ?? g.title}>
              <h3>{g.title}</h3>
              <ul className="chips">{(g.items || []).map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ profile, toast }) {
  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <h2>Let's build<br />something.</h2>
        <p className="lede">
          I'm open to full stack roles, freelance builds and research collaborations. Email is the fastest way to reach me.
        </p>
        <div className="cta">
          <button
            className="btn red"
            type="button"
            onClick={async () => toast((await copyText(profile.email)) ? "Email copied" : profile.email)}
          >
            Copy my email
          </button>
          <a className="btn white" href={safeUrl(profile.github)} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn ghost" href={safeUrl(profile.linkedin)} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
    </section>
  );
}

export function Footer({ profile }) {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
