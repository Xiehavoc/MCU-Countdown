document.querySelectorAll(".carousel-track").forEach((slider) => {
  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener("mousedown", (e) => {
    isDown = true;
    slider.style.cursor = "grabbing";
    slider.style.scrollBehavior = "auto"; // Disable smooth scroll during drag
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener("mouseleave", () => {
    isDown = false;
    slider.style.cursor = "pointer";
  });

  slider.addEventListener("mouseup", () => {
    isDown = false;
    slider.style.cursor = "pointer";
    slider.style.scrollBehavior = "smooth";
  });

  slider.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5; // Scroll speed multiplier
    slider.scrollLeft = scrollLeft - walk;
  });

  track.addEventListener(
    "wheel",
    (e) => {
      // Only intercept if there's horizontal content to scroll
      if (track.scrollWidth > track.clientWidth) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    },
    { passive: false },
  );
});
