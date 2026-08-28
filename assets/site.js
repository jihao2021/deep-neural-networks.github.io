const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".lab-panel");

function activatePanel(panelId) {
  tabButtons.forEach((button) => {
    const isActive = button.dataset.panel === panelId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  panels.forEach((panel) => {
    const isActive = panel.id === panelId;
    panel.classList.toggle("active", isActive);
    panel.hidden = !isActive;
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => activatePanel(button.dataset.panel));
});

const homeDeckSlides = [
  "Introduction to Artificial Neural Networks",
  "Workshop Content",
  "Deep Learning In Context",
  "Why Deep Learning Grew Quickly",
  "Transition To Neural Networks",
  "Biological And Artificial Neurons",
  "Input, Hidden, And Output Layers",
  "Fashion-MNIST Classification Task",
  "Inputs And Logits",
  "Weights, Bias, And ReLU",
  "Activation Calculation Review",
  "Moving Activations Forward",
  "Three Training Steps",
  "Training Pipeline",
  "Deep Learning Applications",
  "Neural-Network Packages",
  "PyTorch Tensors",
  "PyTorch Workflow",
  "Lab Task Restated",
  "Anaconda And Jupyter Setup",
  "CARC OnDemand",
  "Working With Data",
  "Import Required Modules",
  "Define Training And Test Datasets",
  "Define DataLoaders",
  "Create The Model",
  "Choose Loss And Optimizer",
  "Define The Training Function",
  "Evaluate On Test Data",
  "Run The Epoch Loop",
  "Save Model Weights",
  "Load Model Weights",
  "Make A Prediction",
];
const homeDeckImage = document.querySelector("[data-home-deck-image]");
const homeDeckStatus = document.querySelector("[data-home-deck-status]");
const homeDeckTitle = document.querySelector("[data-home-deck-title]");
const homeDeckPreviousButton = document.querySelector("[data-home-deck-prev]");
const homeDeckNextButton = document.querySelector("[data-home-deck-next]");

function updateHomeDeck(index) {
  if (!homeDeckImage) return;

  const slideIndex = (index + homeDeckSlides.length) % homeDeckSlides.length;
  const slideNumber = String(slideIndex + 1).padStart(2, "0");
  const slideTitleText = homeDeckSlides[slideIndex];
  const slideBase = homeDeckImage.dataset.slideBase || "assets/slides/building-neural-networks";

  homeDeckImage.src = `${slideBase}/slide-${slideNumber}.png`;
  homeDeckImage.alt = `Slide ${slideIndex + 1}: ${slideTitleText}.`;

  if (homeDeckStatus) {
    homeDeckStatus.textContent = `Slide ${slideNumber} of ${homeDeckSlides.length}`;
  }

  if (homeDeckTitle) {
    homeDeckTitle.textContent = slideTitleText;
  }
}

if (homeDeckImage) {
  document.body.classList.add("home-deck-enhanced");

  let homeDeckIndex = 0;
  updateHomeDeck(homeDeckIndex);

  homeDeckPreviousButton?.addEventListener("click", () => {
    homeDeckIndex = (homeDeckIndex - 1 + homeDeckSlides.length) % homeDeckSlides.length;
    updateHomeDeck(homeDeckIndex);
  });

  homeDeckNextButton?.addEventListener("click", () => {
    homeDeckIndex = (homeDeckIndex + 1) % homeDeckSlides.length;
    updateHomeDeck(homeDeckIndex);
  });
}

const slideDocs = Array.from(document.querySelectorAll(".slide-doc"));
const slideLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#slide-"]'));
const slideStatus = document.querySelector("[data-slide-status]");
const slideTitle = document.querySelector("[data-slide-title]");
const previousSlideButton = document.querySelector("[data-slide-prev]");
const nextSlideButton = document.querySelector("[data-slide-next]");

function getSlideTitle(slide) {
  return slide?.querySelector(".slide-body h2")?.textContent.trim() || "";
}

function getSlideIndexFromHash() {
  if (!window.location.hash) return 0;
  const slideIndex = slideDocs.findIndex((slide) => `#${slide.id}` === window.location.hash);
  return slideIndex === -1 ? 0 : slideIndex;
}

function updateSlide(index, options = {}) {
  if (!slideDocs.length) return;

  const activeIndex = (index + slideDocs.length) % slideDocs.length;
  const activeSlide = slideDocs[activeIndex];

  slideDocs.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeIndex;
    slide.classList.toggle("active", isActive);
    slide.hidden = !isActive;
  });

  slideLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeSlide.id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (slideStatus) {
    slideStatus.textContent = `Slide ${String(activeIndex + 1).padStart(2, "0")} of ${slideDocs.length}`;
  }

  if (slideTitle) {
    slideTitle.textContent = getSlideTitle(activeSlide);
  }

  if (options.updateHash !== false) {
    window.history.replaceState(null, "", `#${activeSlide.id}`);
  }
}

if (slideDocs.length) {
  document.body.classList.add("deck-enhanced");

  let currentSlideIndex = getSlideIndexFromHash();
  updateSlide(currentSlideIndex, { updateHash: false });

  previousSlideButton?.addEventListener("click", () => {
    currentSlideIndex = (currentSlideIndex - 1 + slideDocs.length) % slideDocs.length;
    updateSlide(currentSlideIndex);
  });

  nextSlideButton?.addEventListener("click", () => {
    currentSlideIndex = (currentSlideIndex + 1) % slideDocs.length;
    updateSlide(currentSlideIndex);
  });

  slideLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetIndex = slideDocs.findIndex((slide) => `#${slide.id}` === link.getAttribute("href"));
      if (targetIndex === -1) return;

      event.preventDefault();
      currentSlideIndex = targetIndex;
      updateSlide(currentSlideIndex);
    });
  });

  window.addEventListener("hashchange", () => {
    currentSlideIndex = getSlideIndexFromHash();
    updateSlide(currentSlideIndex, { updateHash: false });
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      currentSlideIndex = (currentSlideIndex + 1) % slideDocs.length;
      updateSlide(currentSlideIndex);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      currentSlideIndex = (currentSlideIndex - 1 + slideDocs.length) % slideDocs.length;
      updateSlide(currentSlideIndex);
    }
  });
}
