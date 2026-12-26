import { useEffect, useState } from "react";

/** True while the element is near the viewport, so the scene can rest when nobody sees it. */
export function useInView(ref) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "120px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}
