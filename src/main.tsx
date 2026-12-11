import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
// The build pre-renders the page into #root; hydrate it if present, otherwise render (dev).
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
