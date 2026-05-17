function initScrollSpy() {
  var navLinks = document.querySelectorAll(".nav-links a");
  var sections = document.querySelectorAll("section[id]");

  function onScroll() {
    var scrollY = window.scrollY;
    var activeSectionId = null;

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop - 120;
      var sectionBottom = sectionTop + section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        activeSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      var linkTarget = link.getAttribute("href").replace("#", "");
      if (linkTarget === activeSectionId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  window.addEventListener("scroll", onScroll);
  onScroll();
}

function initThemeToggle() {
  var htmlElement = document.documentElement;
  var toggleButton = document.getElementById("theme-toggle-button");
  var savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    htmlElement.classList.add("dark");
    toggleButton.setAttribute("aria-pressed", "true");
  } else if (savedTheme === "light") {
    htmlElement.classList.remove("dark");
    toggleButton.setAttribute("aria-pressed", "false");
  }

  toggleButton.addEventListener("click", function () {
    var isDark = htmlElement.classList.contains("dark");

    if (isDark) {
      htmlElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      toggleButton.setAttribute("aria-pressed", "false");
    } else {
      htmlElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      toggleButton.setAttribute("aria-pressed", "true");
    }
  });
}

function initPortfolioFilters() {
  var filterButtons = document.querySelectorAll(".portfolio-filter");
  var portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (btn) {
        btn.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
          "shadow-lg",
          "shadow-primary/50",
        );
        btn.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
          "border",
          "border-slate-300",
          "dark:border-slate-700",
        );
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );
      button.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
      button.setAttribute("aria-pressed", "true");

      var selectedFilter = button.getAttribute("data-filter");

      portfolioItems.forEach(function (item) {
        var itemCategory = item.getAttribute("data-category");

        if (selectedFilter === "all" || itemCategory === selectedFilter) {
          item.style.display = "block";
          item.style.animation = "fadeIn 0.4s ease forwards";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}

function initTestimonialsCarousel() {
  var carousel = document.getElementById("testimonials-carousel");
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");
  var dots = document.querySelectorAll(".carousel-indicator");

  if (!carousel) return;

  var cards = carousel.querySelectorAll(".testimonial-card");
  var totalCards = cards.length;
  var currentIndex = 0;
  var autoTimer;

  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function setCardWidths() {
    var perView = getCardsPerView();
    var containerWidth = carousel.parentElement.offsetWidth;
    var cardWidth = containerWidth / perView;

    cards.forEach(function (card) {
      card.style.width = cardWidth + "px";
      card.style.flexShrink = "0";
    });
  }

  function goTo(index) {
    var maxIndex = totalCards - getCardsPerView();

    if (index > maxIndex) index = 0;
    if (index < 0) index = maxIndex;

    currentIndex = index;

    var cardWidth = carousel.parentElement.offsetWidth / getCardsPerView();
    var moveBy = currentIndex * cardWidth;
    carousel.style.transform = "translateX(" + moveBy + "px)";

    updateDots(currentIndex);
  }

  function updateDots(activeIndex) {
    dots.forEach(function (dot) {
      var dotIndex = parseInt(dot.getAttribute("data-index"));

      if (dotIndex === activeIndex) {
        dot.classList.add("bg-accent");
        dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
        dot.setAttribute("aria-selected", "true");
        dot.style.width = "24px";
      } else {
        dot.classList.remove("bg-accent");
        dot.classList.add("bg-slate-400", "dark:bg-slate-600");
        dot.setAttribute("aria-selected", "false");
        dot.style.width = "12px";
      }
    });
  }

  function startAutoPlay() {
    autoTimer = setInterval(function () {
      goTo(currentIndex + 1);
    }, 4000);
  }

  function resetAutoPlay() {
    clearInterval(autoTimer);
    startAutoPlay();
  }

  nextBtn.addEventListener("click", function () {
    goTo(currentIndex + 1);
    resetAutoPlay();
  });

  prevBtn.addEventListener("click", function () {
    goTo(currentIndex - 1);
    resetAutoPlay();
  });

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      goTo(parseInt(dot.getAttribute("data-index")));
      resetAutoPlay();
    });
  });

  window.addEventListener("resize", function () {
    setCardWidths();
    goTo(currentIndex);
  });

  setCardWidths();
  goTo(0);
  startAutoPlay();
}

function initSettingsSidebar() {
  var settingsToggle = document.getElementById("settings-toggle");
  var settingsSidebar = document.getElementById("settings-sidebar");
  var closeSettings = document.getElementById("close-settings");
  var resetSettings = document.getElementById("reset-settings");
  var themeColorsGrid = document.getElementById("theme-colors-grid");
  var fontOptions = document.querySelectorAll(".font-option");

  var themeColors = [
    {
      name: "بنفسجي",
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#a78bfa",
    },
    {
      name: "أزرق",
      primary: "#3b82f6",
      secondary: "#2563eb",
      accent: "#60a5fa",
    },
    {
      name: "أخضر",
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399",
    },
    {
      name: "أحمر",
      primary: "#ef4444",
      secondary: "#dc2626",
      accent: "#f87171",
    },
    {
      name: "برتقالي",
      primary: "#f97316",
      secondary: "#ea580c",
      accent: "#fb923c",
    },
    {
      name: "وردي",
      primary: "#ec4899",
      secondary: "#db2777",
      accent: "#f472b6",
    },
    {
      name: "سماوي",
      primary: "#06b6d4",
      secondary: "#0891b2",
      accent: "#22d3ee",
    },
    {
      name: "بني",
      primary: "#f59e0b",
      secondary: "#d97706",
      accent: "#fbbf24",
    },
  ];

  function applyThemeColor(colorObj) {
    document.documentElement.style.setProperty(
      "--color-primary",
      colorObj.primary,
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      colorObj.secondary,
    );
    document.documentElement.style.setProperty(
      "--color-accent",
      colorObj.accent,
    );
  }

  function applyFont(fontName) {
    document.body.classList.remove(
      "font-tajawal",
      "font-cairo",
      "font-alexandria",
    );
    document.body.classList.add("font-" + fontName);
  }

  function markActiveFont(activeFontName) {
    fontOptions.forEach(function (option) {
      var optionFont = option.getAttribute("data-font");
      if (optionFont === activeFontName) {
        option.classList.add(
          "active",
          "border-primary/50",
          "bg-slate-50",
          "dark:bg-slate-800/50",
        );
        option.setAttribute("aria-checked", "true");
      } else {
        option.classList.remove(
          "active",
          "border-primary/50",
          "bg-slate-50",
          "dark:bg-slate-800/50",
        );
        option.setAttribute("aria-checked", "false");
      }
    });
  }

  function openSidebar() {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "false");
    settingsToggle.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggle.setAttribute("aria-expanded", "false");
  }

  themeColors.forEach(function (colorObj) {
    var colorButton = document.createElement("button");
    colorButton.setAttribute("type", "button");
    colorButton.setAttribute("title", colorObj.name);
    colorButton.setAttribute("aria-label", "لون " + colorObj.name);
    colorButton.style.backgroundColor = colorObj.primary;
    colorButton.className =
      "w-12 h-12 rounded-xl border-4 border-transparent hover:border-slate-400 transition-all duration-300 hover:scale-110 cursor-pointer";

    colorButton.addEventListener("click", function () {
      applyThemeColor(colorObj);
      localStorage.setItem("themeColor", JSON.stringify(colorObj));

      document
        .querySelectorAll("#theme-colors-grid button")
        .forEach(function (btn) {
          btn.classList.remove("border-white", "scale-110");
          btn.classList.add("border-transparent");
        });
      colorButton.classList.add("border-white", "scale-110");
      colorButton.classList.remove("border-transparent");
    });

    themeColorsGrid.appendChild(colorButton);
  });

  var savedColor = localStorage.getItem("themeColor");
  if (savedColor) applyThemeColor(JSON.parse(savedColor));

  var savedFont = localStorage.getItem("selectedFont") || "tajawal";
  applyFont(savedFont);
  markActiveFont(savedFont);

  fontOptions.forEach(function (option) {
    option.addEventListener("click", function () {
      var selectedFont = option.getAttribute("data-font");
      applyFont(selectedFont);
      markActiveFont(selectedFont);
      localStorage.setItem("selectedFont", selectedFont);
    });
  });

  settingsToggle.addEventListener("click", function () {
    var isOpen = !settingsSidebar.classList.contains("translate-x-full");
    if (isOpen) closeSidebar();
    else openSidebar();
  });

  closeSettings.addEventListener("click", closeSidebar);

  document.addEventListener("click", function (event) {
    var isClickInsideSidebar = settingsSidebar.contains(event.target);
    var isClickOnToggle = settingsToggle.contains(event.target);
    if (!isClickInsideSidebar && !isClickOnToggle) closeSidebar();
  });

  resetSettings.addEventListener("click", function () {
    applyFont("tajawal");
    markActiveFont("tajawal");
    localStorage.removeItem("selectedFont");

    applyThemeColor(themeColors[0]);
    localStorage.removeItem("themeColor");

    document
      .querySelectorAll("#theme-colors-grid button")
      .forEach(function (btn) {
        btn.classList.remove("border-white", "scale-110");
        btn.classList.add("border-transparent");
      });
  });
}

function initScrollToTop() {
  var scrollToTopButton = document.getElementById("scroll-to-top");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollToTopButton.classList.remove("opacity-0", "invisible");
      scrollToTopButton.classList.add("opacity-100", "visible");
    } else {
      scrollToTopButton.classList.add("opacity-0", "invisible");
      scrollToTopButton.classList.remove("opacity-100", "visible");
    }
  });

  scrollToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initScrollSpy();
  initThemeToggle();
  initPortfolioFilters();
  initTestimonialsCarousel();
  initSettingsSidebar();
  initScrollToTop();
});
