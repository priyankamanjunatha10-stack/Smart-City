document.addEventListener("DOMContentLoaded", () => {
  const loadingScreen = document.getElementById("loadingScreen");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loadingScreen.classList.add("fade-out");
    }, 400); // Guarantees visual smooth initialization pipeline loops
  });

  const themeToggle = document.getElementById("themeToggle");
  const storedThemeConfig = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", storedThemeConfig);
  syncThemeIconLayout(storedThemeConfig);

  themeToggle.addEventListener("click", () => {
    const activeState = document.documentElement.getAttribute("data-theme");
    const operationalTarget = activeState === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", operationalTarget);
    localStorage.setItem("theme", operationalTarget);
    syncThemeIconLayout(operationalTarget);
  });

  function syncThemeIconLayout(state) {
    themeToggle.innerHTML = state === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }

  const mainNavbar = document.getElementById("mainNavbar");
  const scrollProgressBar = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTopControlBtn");

  window.addEventListener("scroll", () => {
    const internalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (internalScrollHeight > 0) {
      const calculationFactor = (window.pageYOffset / internalScrollHeight) * 100;
      scrollProgressBar.style.width = calculationFactor + "%";
    }

    if (window.scrollY > 60) {
      mainNavbar.classList.add("sticky-nav");
      backToTopBtn.classList.add("visible");
    } else {
      mainNavbar.classList.remove("sticky-nav");
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const closeBanner = document.getElementById("closeBanner");
  const announcementBanner = document.getElementById("announcementBanner");
  if(closeBanner) {
    closeBanner.addEventListener("click", () => {
      announcementBanner.style.display = "none";
      mainNavbar.style.top = "0px";
    });
  }

  const metricCounters = document.querySelectorAll(".counter-value");
  const countingSpeedInterval = 180;

  const initiateCountingSequence = (node) => {
    const evaluateUpdate = () => {
      const targetMax = +node.getAttribute("data-target");
      const primaryCurrentVal = +node.innerText.replace(/[+\sMillion]/g, '');
      const mathematicalIncrement = targetMax / countingSpeedInterval;

      if (primaryCurrentVal < targetMax) {
        const structuralCeilValue = Math.ceil(primaryCurrentVal + mathematicalIncrement);
        node.innerText = structuralCeilValue + (targetMax === 5 ? " Million+" : "+");
        setTimeout(evaluateUpdate, 15);
      } else {
        node.innerText = targetMax + (targetMax === 5 ? " Million+" : "+");
      }
    };
    evaluateUpdate();
  };

  const scrollViewportObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("counter-value")) {
          initiateCountingSequence(entry.target);
        } else {
          entry.target.classList.add("reveal-active");
        }
        scrollViewportObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  metricCounters.forEach(c => scrollViewportObserver.observe(c));
  document.querySelectorAll(".scroll-animate").forEach(section => scrollViewportObserver.observe(section));

  const clickableUtilityCards = document.querySelectorAll(".utility-card");
  clickableUtilityCards.forEach(card => {
    card.addEventListener("click", (e) => {
      const targetsDrawerElement = card.querySelector(".drawer-info");
      targetsDrawerElement.classList.toggle("open");
    });
  });

  const searchInput = document.getElementById("portalSearch");
  searchInput.addEventListener("input", (e) => {
    const rawSearchText = e.target.value.toLowerCase().trim();
    const activeSearchQueryTargets = document.querySelectorAll(".search-target-grid > div");
    
    activeSearchQueryTargets.forEach(card => {
      const datasetIndexKeys = card.getAttribute("data-search-name");
      if (datasetIndexKeys && datasetIndexKeys.includes(rawSearchText)) {
        card.classList.remove("hidden-by-search");
      } else {
        card.classList.add("hidden-by-search");
      }
    });
  });

  const countdownTimerElements = document.querySelectorAll(".countdown-timer-wrapper");
  countdownTimerElements.forEach(timer => {
    const rawTargetDateString = timer.getAttribute("data-target-date");
    const calculatedTargetTimestamp = new Date(rawTargetDateString).getTime();

    const processingIntervalLoop = setInterval(() => {
      const activeCurrentTimestamp = new Date().getTime();
      const relativeDistanceDelta = calculatedTargetTimestamp - activeCurrentTimestamp;

      if (relativeDistanceDelta < 0) {
        clearInterval(processingIntervalLoop);
        timer.innerHTML = "<div class='event-active-label'>Event Architecture Node Live</div>";
        return;
      }

      const calculatedDays = Math.floor(relativeDistanceDelta / (1000 * 60 * 60 * 24));
      const calculatedHours = Math.floor((relativeDistanceDelta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const calculatedMins = Math.floor((relativeDistanceDelta % (1000 * 60 * 60)) / (1000 * 60));

      timer.querySelector(".days-val").innerText = String(calculatedDays).padStart(2, "0");
      timer.querySelector(".hours-val").innerText = String(calculatedHours).padStart(2, "0");
      timer.querySelector(".mins-val").innerText = String(calculatedMins).padStart(2, "0");
    }, 1000);
  });

  const lightboxGallery = document.getElementById("lightboxGallery");
  const lightboxActiveImage = document.getElementById("lightboxActiveImage");
  const closeGalleryBtn = document.getElementById("closeGallery");

  document.querySelectorAll(".toggle-gallery-trigger").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const computedCardMediaSrc = btn.closest(".glass-card").querySelector(".attraction-image-container img").getAttribute("src");
      lightboxActiveImage.setAttribute("src", computedCardMediaSrc);
      lightboxGallery.classList.add("active");
    });
  });

  if(closeGalleryBtn) {
    closeGalleryBtn.addEventListener("click", () => lightboxGallery.classList.remove("active"));
    lightboxGallery.addEventListener("click", () => lightboxGallery.classList.remove("active"));
  }

  const citizenFeedbackForm = document.getElementById("citizenFeedbackForm");
  citizenFeedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let evaluationStructuralSuccess = true;

    const targetedFieldName = document.getElementById("inputName");
    const targetedFieldEmail = document.getElementById("inputEmail");
    const targetedFieldMessage = document.getElementById("inputMessage");

    if (targetedFieldName.value.trim().length <= 2) {
      document.getElementById("errName").style.display = "block";
      evaluationStructuralSuccess = false;
    } else {
      document.getElementById("errName").style.display = "none";
    }

    const standardEmailRegexSyntax = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!standardEmailRegexSyntax.test(targetedFieldEmail.value.trim())) {
      document.getElementById("errEmail").style.display = "block";
      evaluationStructuralSuccess = false;
    } else {
      document.getElementById("errEmail").style.display = "none";
    }

    if (targetedFieldMessage.value.trim() === "") {
      document.getElementById("errMessage").style.display = "block";
      evaluationStructuralSuccess = false;
    } else {
      document.getElementById("errMessage").style.display = "none";
    }

    if (evaluationStructuralSuccess) {
      alert("Verification clear. Feedback telemetry dispatched into smart civic queues.");
      citizenFeedbackForm.reset();
    }
  });

  const accordionTriggers = document.querySelectorAll(".accordion-action-header");
  accordionTriggers.forEach(btn => {
    btn.addEventListener("click", () => {
      const collapsiblePanelBody = btn.nextElementSibling;
      if (collapsiblePanelBody.style.maxHeight) {
        collapsiblePanelBody.style.maxHeight = null;
      } else {
        // Closes adjacent nodes to preserve spacing metrics cleanly
        document.querySelectorAll(".accordion-collapsible-content").forEach(p => p.style.maxHeight = null);
        collapsiblePanelBody.style.maxHeight = collapsiblePanelBody.scrollHeight + "px";
      }
    });
  });
});

window.switchTransit = function(targetKeyString) {
  document.querySelectorAll(".transit-tab-content").forEach(contentBox => contentBox.classList.remove("active"));
  document.querySelectorAll(".transit-tab-btn").forEach(btnTrigger => btnTrigger.classList.remove("active"));
  
  const targetedContentContainer = document.getElementById(targetKeyString);
  if(targetedContentContainer) {
    targetedContentContainer.classList.add("active");
  }
  if(event && event.currentTarget) {
    event.currentTarget.classList.add("active");
  }
};