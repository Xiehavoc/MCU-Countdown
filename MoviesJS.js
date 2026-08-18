document.addEventListener("DOMContentLoaded", () => {
  fetch("movies.json") // Make sure this matches your JSON filename
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      renderPhases(data);
    })
    .catch((error) => console.error("Error loading movie data:", error));
});

function renderPhases(phases) {
  const container = document.getElementById("phases-container");
  container.innerHTML = "";

  phases.forEach((phaseData) => {
    const phaseSection = document.createElement("div");
    phaseSection.className = "phase-section";

    // Automatically generates IDs like: phase-1, phase-2, phase-3...
    const phaseId = phaseData.phase.toLowerCase().replace(/\s+/g, "-");
    phaseSection.id = phaseId;

    const phaseTitle = document.createElement("h3");
    phaseTitle.className = "phase-title";
    phaseTitle.textContent = phaseData.phase;

    // 3. Create Carousel Outer Frame
    const carouselContainer = document.createElement("div");
    carouselContainer.className = "carousel-container";

    // 4. Create Navigation Buttons
    const prevBtn = document.createElement("button");
    prevBtn.className = "nav-btn prev";
    prevBtn.innerHTML = "&#10094;";
    prevBtn.setAttribute("aria-label", "Previous");

    const nextBtn = document.createElement("button");
    nextBtn.className = "nav-btn next";
    nextBtn.innerHTML = "&#10095;";
    nextBtn.setAttribute("aria-label", "Next");

    // 5. Create Carousel Track
    const carouselTrack = document.createElement("div");
    carouselTrack.className = "carousel-track";

    // 6. Populate Movie Cards
    phaseData.movies.forEach((movie) => {
      const card = document.createElement("div");
      card.className = "movie-card";

      card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title} (${movie.year})" class="card-bg" loading="lazy" />
        <div class="card-overlay ${movie.tint || "red-tint"}"></div>
        <div class="card-info">
          <h4>${movie.title} (${movie.year})</h4>
          <span>${movie.type}</span>
        </div>
      `;
      carouselTrack.appendChild(card);
    });

    // 7. Attach Click Scroll Events to Buttons
    prevBtn.addEventListener("click", () => {
      carouselTrack.scrollBy({
        left: -320,
        behavior: "smooth",
      });
    });

    nextBtn.addEventListener("click", () => {
      carouselTrack.scrollBy({
        left: 320,
        behavior: "smooth",
      });
    });

    // 8. Assemble DOM Elements
    carouselContainer.appendChild(prevBtn);
    carouselContainer.appendChild(carouselTrack);
    carouselContainer.appendChild(nextBtn);

    phaseSection.appendChild(phaseTitle);
    phaseSection.appendChild(carouselContainer);
    container.appendChild(phaseSection);
  });
}
