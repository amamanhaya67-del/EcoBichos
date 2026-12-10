import { createRoot } from "react-dom/client";
import "./roundrect";
import "@fontsource/fredoka/latin-500.css";
import "@fontsource/fredoka/latin-700.css";
import "./styles.css";
import "./android.css";
import { GameView } from "./game/GameView";

const root = document.getElementById("root");
if (!root) throw new Error("Não foi possível abrir o jogo.");
createRoot(root).render(<GameView />);
