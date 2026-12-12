(() => {
  "use strict";

  const preview = document.querySelector("[data-preview]");
  const image = preview.querySelector(".preview-image");
  const button = preview.querySelector(".preview-button");
  const state = preview.querySelector("[data-state]");
  const action = preview.querySelector("[data-action]");
  const message = preview.querySelector(".preview-message");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const frameFolder = new URL(".", image.src);
  const lastFrame = 12;
  const frameDuration = 750 / lastFrame;
  const loadedFrames = new Map();

  let currentFrame = 0;
  let targetFrame = 0;
  let requestNumber = 0;
  let animationFrame;
  let motionReady = false;

  function frameUrl(index) {
    return new URL(`${String(index).padStart(2, "0")}.jpg`, frameFolder).href;
  }

  function loadFrame(index) {
    if (!loadedFrames.has(index)) {
      const frameImage = new Image();
      const load = new Promise((resolve, reject) => {
        frameImage.onload = resolve;
        frameImage.onerror = reject;
        frameImage.src = frameUrl(index);
      });
      const decode = load.then(() => frameImage.decode?.()).catch((error) => {
        loadedFrames.delete(index);
        throw error;
      });
      loadedFrames.set(index, decode);
    }
    return loadedFrames.get(index);
  }

  function prepareMotion() {
    if (motionPreference.matches || motionReady) return;

    const indices = Array.from({ length: lastFrame + 1 }, (_, index) => index);
    Promise.all(indices.map(loadFrame)).then(() => { motionReady = true; }).catch(() => {});
  }

  function showFrame(index) {
    if (currentFrame === index) return;
    image.src = frameUrl(index);
    currentFrame = index;
  }

  function showState(pressed) {
    preview.dataset.powered = String(pressed);
    button.setAttribute("aria-pressed", String(pressed));
    state.textContent = pressed ? "Engaged" : "Standby";
    action.textContent = pressed ? "Release plate" : "Press plate";
  }

  function animateTo(destination) {
    const start = currentFrame;
    const distance = Math.abs(destination - start);
    const direction = Math.sign(destination - start);
    const startTime = performance.now();

    function step(now) {
      const elapsedFrames = Math.floor((now - startTime) / frameDuration);
      const offset = Math.min(distance, elapsedFrames);
      showFrame(start + offset * direction);

      if (currentFrame !== destination) animationFrame = requestAnimationFrame(step);
    }

    animationFrame = requestAnimationFrame(step);
  }

  button.addEventListener("click", async () => {
    const request = ++requestNumber;
    const destination = targetFrame === 0 ? lastFrame : 0;
    targetFrame = destination;
    cancelAnimationFrame(animationFrame);
    message.hidden = true;
    showState(destination !== 0);

    try {
      await loadFrame(destination);
    } catch {
      if (request !== requestNumber) return;

      targetFrame = currentFrame;
      showState(currentFrame !== 0);
      message.hidden = false;
      message.textContent = "The preview image could not load. Press again to retry.";
      return;
    }

    if (request !== requestNumber) return;

    if (motionPreference.matches || !motionReady || currentFrame === destination) {
      showFrame(destination);
    } else {
      animateTo(destination);
    }
  });

  motionPreference.addEventListener("change", () => {
    if (motionPreference.matches) {
      const destination = targetFrame;
      cancelAnimationFrame(animationFrame);
      loadFrame(destination).then(() => {
        if (motionPreference.matches && targetFrame === destination) showFrame(destination);
      }).catch(() => {});
    } else {
      prepareMotion();
    }
  });

  button.hidden = false;

  function preparePreview() {
    loadFrame(lastFrame).catch(() => {});
    prepareMotion();
  }

  if (document.readyState === "complete") preparePreview();
  else window.addEventListener("load", preparePreview, { once: true });
})();
