import "./styles/base.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/footer.css";
import "./styles/responsive.css";
import { initInteractions } from "./interactions";
import { renderApp } from "./sections";

const root = document.querySelector<HTMLDivElement>("#app");

if (root) {
  root.innerHTML = renderApp();
  initInteractions();
}
