import { createRoot } from "react-dom/client";
// Brand type system (makernik/brand tokens/type-scale): Space Grotesk 500, IBM Plex Sans 400/500,
// IBM Plex Mono 400, IBM Plex Sans Condensed 500. Self-hosted via fontsource.
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-sans-condensed/latin-500.css";
// Brand tokens (vendored from makernik/brand v1.1.1, see src/styles/makernik/README.md)
import "./styles/makernik/colors.css";
import "./styles/makernik/type-scale.css";
import "./styles/makernik/spacing.css";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
