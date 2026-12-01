import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./assets/fonts/fonts.css";
import "./styles/scss/styles.scss";

const root = createRoot(document.getElementById("root"));

root.render(<App />);
