import { useEffect, useState } from "react";

/**
 * Tracks which chapter owns the viewport's reading line.
 * Reads geometry directly so tall pinned sections stay accurate.
 */
export default function useScrollSpy(ids, offsetRatio = 0.38) {
  const [activeId, setActiveId] = useState(ids[0]);
  const idKey = ids.join("|");

  useEffect(() => {
    const idList = idKey.split("|");
    let frame = null;

    const update = () => {
      frame = null;
      const readingLine = window.innerHeight * offsetRatio;
      let current = idList[0];

      for (const id of idList) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= readingLine) current = id;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = idList[idList.length - 1];
      }

      setActiveId((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [idKey, offsetRatio]);

  return activeId;
}
