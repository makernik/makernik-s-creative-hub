import { createRoot } from "react-dom/client";
// Same brand fonts, tokens and styles as the main entry (src/main.tsx).
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-sans-condensed/latin-500.css";
import "./styles/makernik/colors.css";
import "./styles/makernik/type-scale.css";
import "./styles/makernik/spacing.css";
import Lotrdle from "./pages/Lotrdle.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<Lotrdle />);
