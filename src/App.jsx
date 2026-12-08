import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "./lib/gsap";
import { chapters } from "./data/portfolio";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion";
import useSmoothScroll from "./hooks/useSmoothScroll";
import useScrollSpy from "./hooks/useScrollSpy";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Navigation from "./components/Navigation";
import ChapterRail from "./components/ChapterRail";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Evolution from "./components/Evolution";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import CodingProfiles from "./components/CodingProfiles";
import Education from "./components/Education";
import Future from "./components/Future";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import ScrollField from "./components/ScrollField";

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [loaded, setLoaded] = useState(reduced);
  const chapterIds = useMemo(() => chapters.map((chapter) => chapter.id), []);
  const activeId = useScrollSpy(chapterIds);
  const activeChapter =
    chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];

  const handleLoaded = useCallback(() => setLoaded(true), []);
  useSmoothScroll(loaded && !reduced);

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!reduced) window.scrollTo(0, 0);
  }, [reduced]);

  useEffect(() => {
    document.body.classList.toggle("is-loading", !loaded);
    if (loaded) {
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 240);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [loaded]);

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };

    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    const onResize = () => {
      window.setTimeout(refresh, 180);
    };
    window.addEventListener("orientationchange", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Loader onComplete={handleLoaded} reducedMotion={reduced} />
      <Cursor />
      <ScrollField />
      <div className="site-noise" aria-hidden="true" />

      <Navigation activeChapter={activeChapter} />
      <ChapterRail activeId={activeId} />

      <main id="main" tabIndex={-1}>
        <Hero ready={loaded} />
        <Story />
        <Evolution />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <CodingProfiles />
        <Education />
        <Future />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
    </>
  );
}
