
/*
  WITH LOVE AND GRATITUDE
  Cinematic photograph slideshow
*/

export function initGallery() {
  const galleries = document.querySelectorAll("[data-gallery]");

  if (!galleries.length) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  galleries.forEach((gallery) => {
    const slides = [...gallery.querySelectorAll("[data-gallery-slide]")];
    const previousButton = gallery.querySelector("[data-gallery-prev]");
    const nextButton = gallery.querySelector("[data-gallery-next]");
    const pauseButton = gallery.querySelector("[data-gallery-pause]");
    const dots = [...gallery.querySelectorAll("[data-gallery-dot]")];
    const counter = gallery.querySelector("[data-gallery-counter]");

    if (!slides.length) return;

    const intervalDuration = 6000;

    let activeIndex = 0;
    let timer = null;
    let paused = reducedMotion;
    let manuallyPaused = false;

    const updatePauseButton = () => {
      if (!pauseButton) return;

      pauseButton.textContent = paused
        ? "Resume slideshow"
        : "Pause slideshow";

      pauseButton.setAttribute("aria-pressed", String(paused));
    };

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;

        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });

      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === activeIndex;

        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });

      if (counter) {
        counter.textContent =
          `${String(activeIndex + 1).padStart(2, "0")} / ` +
          `${String(slides.length).padStart(2, "0")}`;
      }
    };

    const stopTimer = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startTimer = () => {
      stopTimer();

      if (paused || document.hidden || slides.length < 2) return;

      timer = window.setInterval(() => {
        showSlide(activeIndex + 1);
      }, intervalDuration);
    };

    const setPaused = (shouldPause, manual = false) => {
      paused = shouldPause;

      if (manual) {
        manuallyPaused = shouldPause;
      }

      updatePauseButton();

      if (paused) {
        stopTimer();
      } else {
        startTimer();
      }
    };

    previousButton?.addEventListener("click", () => {
      showSlide(activeIndex - 1);
      startTimer();
    });

    nextButton?.addEventListener("click", () => {
      showSlide(activeIndex + 1);
      startTimer();
    });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        startTimer();
      });
    });

    pauseButton?.addEventListener("click", () => {
      setPaused(!paused, true);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopTimer();
      } else if (!manuallyPaused && !reducedMotion) {
        setPaused(false);
      }
    });

    gallery.addEventListener("mouseenter", () => {
      if (!manuallyPaused && !reducedMotion) {
        stopTimer();
      }
    });

    gallery.addEventListener("mouseleave", () => {
      if (!manuallyPaused && !reducedMotion) {
        startTimer();
      }
    });

    gallery.addEventListener("focusin", () => {
      if (!manuallyPaused && !reducedMotion) {
        stopTimer();
      }
    });

    gallery.addEventListener("focusout", (event) => {
      if (
        !gallery.contains(event.relatedTarget) &&
        !manuallyPaused &&
        !reducedMotion
      ) {
        startTimer();
      }
    });

    showSlide(0);
    updatePauseButton();

    if (!reducedMotion) {
      paused = false;
      updatePauseButton();
      startTimer();
    }
  });
}
