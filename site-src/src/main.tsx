import { createRoot } from "react-dom/client";
import "./islands.css";
import { reduced } from "@/lib/reduced";
import HeroText from "./islands/HeroText";
import HeroDots from "./islands/HeroDots";
import HeroCard from "./islands/HeroCard";
import Works from "./islands/Works";
import Alert from "./islands/Alert";
import Widgets from "./islands/Widgets";
import Themes from "./islands/Themes";
import Privacy from "./islands/Privacy";
import Faq from "./islands/Faq";
import Price from "./islands/Price";

document.documentElement.classList.toggle("rm", reduced);

const registry: Record<string, (el: HTMLElement) => React.ReactNode> = {
  "hero-text": () => <HeroText />,
  "hero-dots": () => <HeroDots />,
  "hero-card": (el) => <HeroCard root={el} />,
  works: () => <Works />,
  alert: () => <Alert />,
  widgets: () => <Widgets />,
  themes: () => <Themes />,
  privacy: () => <Privacy />,
  faq: () => <Faq />,
  price: () => <Price />,
};

document.querySelectorAll<HTMLElement>("[data-island]").forEach((el) => {
  const make = registry[el.dataset.island ?? ""];
  if (make) createRoot(el).render(make(el));
});
