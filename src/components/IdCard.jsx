import { useEffect, useState } from "react";
import { safeUrl } from "../lib/util";

function dhakaTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Dhaka" }).format(new Date());
  } catch {
    return "Dhaka";
  }
}

export default function IdCard({ profile }) {
  const [time, setTime] = useState(dhakaTime);
  useEffect(() => {
    const t = setInterval(() => setTime(dhakaTime()), 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="idcard">
      <b>{profile.name}</b>
      <span>{profile.role}</span>
      <dl className="facts2">
        <div><dt>Working at</dt><dd>{profile.company}</dd></div>
        <div><dt>Studied</dt><dd>{profile.studied}</dd></div>
        <div><dt>Based in</dt><dd>{profile.location}</dd></div>
        <div><dt>Local time</dt><dd id="clock">{time}</dd></div>
        <div><dt>Status</dt><dd className="open"><i />Open to work</dd></div>
      </dl>
      <div className="idlinks">
        <a href={safeUrl(profile.github)} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={safeUrl(profile.linkedin)} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#contact">Email</a>
      </div>
    </div>
  );
}
