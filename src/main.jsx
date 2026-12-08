import { createRoot } from "react-dom/client";
import "lenis/dist/lenis.css";
import "./styles/global.css";
import "./styles/animations.css";
import "./styles/components.css";
import "./styles/sections.css";
import "./styles/coding-profiles.css";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
