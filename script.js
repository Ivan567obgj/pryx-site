/* ============================================================
   PRYX — script.js (vanilla, no dependencies)
   ============================================================ */

/* ---------- 1. Scroll reveal (IntersectionObserver) ---------- */

(function () {
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    // Very old browser — just show everything
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

/* ---------- 2. Waitlist form ---------- */

// Formspree form "PRYX waitlist" — submissions arrive by email and in the Formspree dashboard.
const WAITLIST_ENDPOINT = "https://formspree.io/f/xeakkwaj";

(function () {
  const form = document.getElementById("waitlist-form");
  const input = document.getElementById("email");
  const status = document.getElementById("form-status");

  if (!form) return;

  const setStatus = (message, type) => {
    status.textContent = message;
    status.classList.remove("is-error", "is-success");
    if (type) status.classList.add(type);
  };

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = input.value.trim();

    if (!isValidEmail(email)) {
      setStatus("ENTER A VALID EMAIL.", "is-error");
      input.focus();
      return;
    }

    setStatus("SENDING…");

    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("YOU'RE ON THE LIST.", "is-success");
        form.reset();
      } else {
        // Endpoint responded but rejected — honest error, no fake success
        setStatus("SOMETHING WENT WRONG. TRY AGAIN LATER.", "is-error");
      }
    } catch (err) {
      // Network error / endpoint not configured yet
      setStatus("SOMETHING WENT WRONG. TRY AGAIN LATER.", "is-error");
    }
  });
})();
