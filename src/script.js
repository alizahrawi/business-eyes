(() => {
  const root = document.documentElement;
  const eyeStage = document.querySelector("[data-eye-stage]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!eyeStage || reduceMotion.matches) return;

  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let animationFrame = 0;

  const clamp = (value, minimum, maximum) => Math.min(Math.max(value, minimum), maximum);

  const render = () => {
    currentX += (targetX - currentX) * 0.11;
    currentY += (targetY - currentY) * 0.11;

    root.style.setProperty("--eye-x", `${currentX.toFixed(2)}px`);
    root.style.setProperty("--eye-y", `${currentY.toFixed(2)}px`);
    animationFrame = window.requestAnimationFrame(render);
  };

  const followPointer = (event) => {
    const horizontal = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
    const vertical = clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1);
    const range = clamp(eyeStage.clientWidth * 0.035, 10, 25);

    targetX = horizontal * range;
    targetY = vertical * range;
  };

  const returnToCenter = () => {
    targetX = 0;
    targetY = 0;
  };

  const followNonMousePointer = (event) => {
    if (event.pointerType !== "mouse") followPointer(event);
  };

  window.addEventListener("mousemove", followPointer, { passive: true });
  window.addEventListener("pointermove", followNonMousePointer, { passive: true });
  window.addEventListener("blur", returnToCenter);
  document.addEventListener("mouseleave", returnToCenter);
  animationFrame = window.requestAnimationFrame(render);

  reduceMotion.addEventListener("change", (event) => {
    if (!event.matches) return;

    window.cancelAnimationFrame(animationFrame);
    root.style.setProperty("--eye-x", "0px");
    root.style.setProperty("--eye-y", "0px");
  });
})();
