/*
  Cinematic gallery module.
  The slideshow markup and real photographs will be added in the photography stage.
  This module deliberately exits cleanly until a [data-gallery] element exists.
*/
export function initGallery() {
  const galleries = document.querySelectorAll("[data-gallery]");
  if (!galleries.length) return;

  galleries.forEach((gallery) => {
    const slides = [...gallery.querySelectorAll("[data-gallery-slide]")];
    if (!slides.length) return;

    let activeIndex = 0;
    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.hidden = !active;
        slide.setAttribute("aria-hidden", String(!active));
      });
    };

    gallery.querySelector("[data-gallery-prev]")?.addEventListener("click", () => showSlide(activeIndex - 1));
    gallery.querySelector("[data-gallery-next]")?.addEventListener("click", () => showSlide(activeIndex + 1));
    showSlide(0);
  });
}
