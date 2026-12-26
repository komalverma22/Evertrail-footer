import { useState } from "react";
import { createRoot } from "react-dom/client";
import EvertrailFooter from "./components/footer/EvertrailFooter";
import { SKY_TOP } from "./lib/scene";
import "./index.css";

/** Preview only (VITE_FIT=figma shows the full-height version): rests the footer on the bottom of the window. Your site just renders <EvertrailFooter />. */
function Preview() {
  const [theme, setTheme] = useState("day");
  return (
    <div className="flex min-h-screen items-end transition-colors duration-[2400ms]" style={{ background: SKY_TOP[theme] }}>
      <EvertrailFooter fit={import.meta.env.VITE_FIT ?? "screen"} onThemeChange={setTheme} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Preview />);
