/* ===================== FAQ DATA ===================== */
const FAQS = [
  {
    q: "Do I need coding experience to land an AI job?",
    a: "No. Many AI roles — prompt engineering, AI automation, AI ops — don't require heavy coding. I'll show you the exact skills each role actually needs."
  },
  {
    q: "How long does the coaching program take?",
    a: "Most students land an offer within 30–90 days depending on how much time they put in. We work at your pace."
  },
  {
    q: "Do you build websites for businesses?",
    a: "Yes. I design and build landing pages, business websites, and e-commerce stores. Prices start from $150 for a landing page."
  },
  {
    q: "Can you teach me web design from scratch?",
    a: "Absolutely. I offer 1-on-1 lessons where I teach HTML, CSS, and JavaScript step by step — you'll build and launch real sites during the lessons."
  },
  {
    q: "How much does coaching cost?",
    a: "AI coaching is $75 (Starter), $100 (Pro), or $125 (Elite). Website design starts at $150. Web design lessons start at $99. Payment plans are available."
  },
  {
    q: "What roles do students land?",
    a: "Prompt Engineer, AI Automation Specialist, AI Operations, AI Content Strategist, Junior AI Developer, and AI Product roles."
  }
];

/* ===================== RENDER FAQ ===================== */
function renderFAQ() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.innerHTML = FAQS.map(item => `
    <div class="faq-item">
      <button class="faq-q" type="button">
        <span>${item.q}</span>
        <i class="fa-solid fa-chevron-down"></i>
      </button>
      <div class="faq-a">
        <p>${item.a}</p>
      </div>
    </div>
  `).join("");

  list.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const answer = item.querySelector(".faq-a");
      const isOpen = item.classList.contains("open");

      list.querySelectorAll(".faq-item").forEach(el => {
        el.classList.remove("open");
        el.querySelector(".faq-a").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

/* ===================== CONTACT FORM ===================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = "Sending...";
    submitBtn.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        note.style.color = "#4f8cff";
        note.textContent = "Application received! I'll reply within 24 hours.";
        form.reset();
      } else {
        note.style.color = "#ef4444";
        note.textContent = "Oops! There was a problem submitting.";
      }
    } catch (error) {
      note.style.color = "#ef4444";
      note.textContent = "Network error. Please try again.";
    } finally {
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
      setTimeout(() => { note.textContent = ""; }, 6000);
    }
  });
}

/* ===================== LEAD MAGNET FORM ===================== */
function initLeadForm() {
  const form = document.getElementById("leadForm");
  const note = document.getElementById("leadNote");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = "Sending...";
    submitBtn.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        note.style.color = "#4f8cff";
        note.textContent = "✅ Sent! Check your inbox — the kit is on its way.";
        form.reset();
      } else {
        note.style.color = "#ef4444";
        note.textContent = "Oops! Something went wrong. Try again.";
      }
    } catch (error) {
      note.style.color = "#ef4444";
      note.textContent = "Network error. Please try again.";
    } finally {
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
      setTimeout(() => { note.textContent = ""; }, 8000);
    }
  });
}

/* ===================== STATS COUNTER ===================== */
function initStatsCounter() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));
}

/* ===================== NAVBAR & SCROLL ===================== */
function initNavbar() {
  const topHeader = document.getElementById("top-header");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    if (topHeader) topHeader.classList.toggle("scrolled", window.scrollY > 40);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ===================== PLAN SELECTION ===================== */
function initPlanSelection() {
  const planButtons = document.querySelectorAll(".plan-btn");
  const goalSelect = document.getElementById("goalSelect");
  if (!planButtons.length || !goalSelect) return;

  planButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan;
      if (!plan) return;

      for (let opt of goalSelect.options) {
        if (opt.textContent.trim() === plan) {
          goalSelect.value = opt.value;
          break;
        }
      }
    });
  });
}

/* ===================== INIT ===================== */
document.addEventListener("DOMContentLoaded", () => {
  renderFAQ();
  initContactForm();
  initLeadForm();
  initStatsCounter();
  initNavbar();
  initScrollReveal();
  initPlanSelection();
});