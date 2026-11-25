/**
 * Interactive Coquette Invitation State Controller
 * Sequence: Landing Page -> Envelope Appears -> Envelope Opens -> Invitation Card Reveals
 */
(function () {
  "use strict";

  const landingSection = document.getElementById("landing-section");
  const envelopeSection = document.getElementById("envelope-section");
  const cardSection = document.getElementById("card-section");

  const openLandingBtn = document.getElementById("open-landing-btn");
  const envelopeTrigger = document.getElementById("envelope-trigger");
  const envelopeHint = document.getElementById("envelope-hint");
  const backToLandingBtn = document.getElementById("back-to-landing-btn");
  const eventTitleHeading = document.getElementById("event-title-heading");
  const replayBtn = document.getElementById("replay-btn");

  if (
    !landingSection ||
    !envelopeSection ||
    !cardSection ||
    !openLandingBtn ||
    !envelopeTrigger ||
    !envelopeHint ||
    !backToLandingBtn ||
    !eventTitleHeading ||
    !replayBtn
  ) {
    return;
  }

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /** @type {"landing" | "envelope" | "opening" | "card"} */
  let currentState = "landing";
  /** @type {number[]} */
  let activeTimers = [];

  /**
   * Schedule a timeout and register it for safe cleanup on state resets.
   * @param {Function} callback
   * @param {number} delayMs
   */
  function schedule(callback, delayMs) {
    const id = window.setTimeout(() => {
      activeTimers = activeTimers.filter((timerId) => timerId !== id);
      callback();
    }, delayMs);
    activeTimers.push(id);
  }

  /** Clear all pending animation timers. */
  function clearTimers() {
    activeTimers.forEach((id) => window.clearTimeout(id));
    activeTimers = [];
  }

  /**
   * Determine transition durations respecting user reduced-motion preferences.
   * @returns {{ viewFade: number, revealDelay: number }}
   */
  function getTimings() {
    if (reducedMotionQuery.matches) {
      return { viewFade: 80, revealDelay: 180 };
    }
    return { viewFade: 360, revealDelay: 1650 };
  }

  /**
   * Transition cleanly between two full-stage views without layout jumps.
   * @param {HTMLElement} fromSection
   * @param {HTMLElement} toSection
   * @param {HTMLElement | null} [focusTarget]
   */
  function transitionViews(fromSection, toSection, focusTarget) {
    const { viewFade } = getTimings();

    fromSection.classList.add("is-leaving");
    fromSection.setAttribute("aria-hidden", "true");

    schedule(() => {
      fromSection.classList.remove("is-active", "is-leaving");
      fromSection.hidden = true;

      toSection.hidden = false;
      toSection.setAttribute("aria-hidden", "false");

      // Trigger CSS transition on next animation frame after removing [hidden]
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          toSection.classList.add("is-active");
          if (focusTarget) {
            focusTarget.focus({ preventScroll: true });
          }
        });
      });
    }, viewFade);
  }

  /** Reset envelope visual and ARIA state back to sealed. */
  function resetEnvelopeState() {
    envelopeTrigger.classList.remove("is-opening", "is-opened");
    envelopeTrigger.setAttribute("aria-expanded", "false");
    envelopeHint.classList.remove("is-hidden");
  }

  /** Step 1 -> Step 2: Reveal the centered sealed envelope. */
  function showEnvelope() {
    if (currentState !== "landing") return;
    clearTimers();
    resetEnvelopeState();
    currentState = "envelope";
    document.body.className = "state-envelope";
    transitionViews(landingSection, envelopeSection, envelopeTrigger);
  }

  /** Step 2 -> Step 3: Animate envelope opening and reveal invitation card. */
  function openEnvelope() {
    if (currentState !== "envelope") return;
    clearTimers();
    currentState = "opening";

    envelopeTrigger.classList.add("is-opening");
    envelopeTrigger.setAttribute("aria-expanded", "true");
    envelopeHint.classList.add("is-hidden");

    const { revealDelay } = getTimings();

    schedule(() => {
      envelopeTrigger.classList.add("is-opened");
      currentState = "card";
      document.body.className = "state-card";
      transitionViews(envelopeSection, cardSection, eventTitleHeading);
    }, revealDelay);
  }

  /** Return smoothly from envelope stage to landing cover. */
  function returnToLanding() {
    if (currentState === "landing") return;
    clearTimers();
    const activeSection = currentState === "card" ? cardSection : envelopeSection;
    currentState = "landing";
    document.body.className = "state-landing";
    resetEnvelopeState();
    transitionViews(activeSection, landingSection, openLandingBtn);
  }

  /** Close revealed card and return to sealed envelope for replay. */
  function replayEnvelope() {
    if (currentState !== "card") return;
    clearTimers();
    resetEnvelopeState();
    currentState = "envelope";
    document.body.className = "state-envelope";
    transitionViews(cardSection, envelopeSection, envelopeTrigger);
  }

  // Event Listeners (mouse click, mobile touch via click, and keyboard)
  openLandingBtn.addEventListener("click", showEnvelope);
  envelopeTrigger.addEventListener("click", openEnvelope);
  envelopeTrigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnvelope();
    }
  });
  backToLandingBtn.addEventListener("click", returnToLanding);
  replayBtn.addEventListener("click", replayEnvelope);
})();
