import { useCallback, useRef, useState } from "react";
import Hero from "./components/Hero";
import { About, Contact, Experience, Footer, Header, Projects, Research, Stack } from "./components/Sections";
import { useContent } from "./lib/useContent";

export default function App() {
  const { content } = useContent();
  const { profile } = content;

  const [toastMsg, setToastMsg] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const timer = useRef(null);
  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 1800);
  }, []);

  return (
    <>
      <Header />
      <Hero profile={profile} deployments={content.deployments} />
      <main>
        <About profile={profile} />
        <Experience experiences={content.experiences} education={content.education} />
        <Projects projects={content.projects} />
        <Research papers={content.papers} />
        <Stack groups={content.skill_groups} />
      </main>
      <Contact profile={profile} toast={toast} />
      <Footer profile={profile} />
      <div className={`toast${toastOn ? " show" : ""}`} role="status" aria-live="polite">{toastMsg}</div>
    </>
  );
}
