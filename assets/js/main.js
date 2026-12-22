import { initCountdowns } from "./countdown.js";
import { initGallery } from "./gallery.js";

document.documentElement.classList.add("js-motion");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealButton = document.querySelector(".reveal-button");
const hiddenMessage = document.querySelector("#hidden-message");

if (revealButton && hiddenMessage) {
  revealButton.addEventListener("click", () => {
    const willOpen = revealButton.getAttribute("aria-expanded") !== "true";
    revealButton.setAttribute("aria-expanded", String(willOpen));
    revealButton.textContent = willOpen ? "Hide my message" : "Reveal my message";
    hiddenMessage.hidden = !willOpen;
    if (willOpen) hiddenMessage.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

initCountdowns();
initGallery();
