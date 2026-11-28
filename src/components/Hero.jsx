import { useEffect, useRef } from "react";
import DecodeHeadline from "./DecodeHeadline";
import DeployBoard from "./DeployBoard";
import IdCard from "./IdCard";
import { GithubMark, Icon, LinkedinMark } from "./Icons";
import { prefersReducedMotion, safeUrl } from "../lib/util";

export default function Hero({ profile, deployments }) {
  const hero = useRef(null);
  const glow = useRef(null);
  const photo = useRef(null);

  // Cursor glow + gentle 3D tilt on the photo
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    const tilt = !prefersReducedMotion() && window.matchMedia("(pointer:fine)").matches;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      if (glow.current) glow.current.style.transform = `translate(${e.clientX - r.left - 260}px,${e.clientY - r.top - 260}px)`;
      if (tilt && photo.current) {
        const p = photo.current.getBoundingClientRect();
        const x = (e.clientX - (p.left + p.width / 2)) / window.innerWidth;
        const y = (e.clientY - (p.top + p.height / 2)) / window.innerHeight;
        photo.current.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
      }
    };
    const leave = () => {
      if (glow.current) glow.current.style.transform = "translate(-999px,-999px)";
      if (photo.current) photo.current.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={hero}>
      <div className="fx" aria-hidden="true">
        <div className="cl c1" />
        <div className="cl c2" />
        <div className="cl c3" />
        <div className="glow" ref={glow} />
      </div>

      <div className="wrap">
        <div className="status"><i />{profile.status}</div>

        <DecodeHeadline words={profile.headline_words} />

        <p className="sub">
          I'm{" "}
          <span className="nm">
            {profile.name}
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 14 C 50 5, 120 4, 197 10" pathLength="1" />
            </svg>
          </span>
          , <span style={{ whiteSpace: "nowrap" }}>a Full Stack</span>{" "}
          <span style={{ whiteSpace: "nowrap" }}>Software Engineer.</span>
        </p>

        <div className="cta">
          <a className="btn red" href="#projects">See my work</a>
          <a className="btn ghost" href="#contact">Get in touch</a>
        </div>

        <div className="socials" aria-label="Find me online">
          <a href={safeUrl(profile.github)} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><GithubMark /></a>
          <a href={safeUrl(profile.linkedin)} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedinMark /></a>
          <a href="#contact" aria-label="Email" title="Email"><Icon name="mail" className="line" /></a>
          <a href="#projects" aria-label="Portfolio projects" title="Projects"><Icon name="grid" className="line" /></a>
        </div>

        <div className="stage">
          <div className="me">
            <div className="pop" ref={photo}>
              <img src="/me.png" alt={profile.name} />
            </div>
            <IdCard profile={profile} />
          </div>
          <DeployBoard deployments={deployments} profile={profile} />
        </div>
      </div>
    </section>
  );
}
