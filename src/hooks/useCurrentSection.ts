import { useEffect, useState } from "react";

const READ_LINE = 0.4;
const BOTTOM_TOLERANCE_PX = 2;

export function useCurrentSection(ids: readonly string[]) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * READ_LINE;
      const present = ids.filter((id) => document.getElementById(id));
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE_PX;
      setCurrent(
        (atBottom
          ? present.at(-1)
          : present.findLast((id) => document.getElementById(id)!.getBoundingClientRect().top <= line)) ?? null,
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  return current;
}
