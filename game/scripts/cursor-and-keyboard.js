export function showHotspotTooltip(hotspot, button, selectedLabel) {
  const tip = document.querySelector("#cursor-tip");
  document.querySelectorAll(".hotspot").forEach((entry) => entry.classList.remove("is-focused"));
  if (!hotspot || !button) {
    tip.classList.remove("is-visible");
    tip.textContent = "";
    return;
  }
  button.classList.add("is-focused");
  const wrap = document.querySelector("#scene-wrap").getBoundingClientRect();
  const rect = button.getBoundingClientRect();
  tip.textContent = selectedLabel ? `Use ${selectedLabel} on ${hotspot.label}` : hotspot.tooltip;
  tip.style.left = `${rect.left - wrap.left + rect.width / 2}px`;
  tip.style.top = `${rect.top - wrap.top}px`;
  tip.classList.add("is-visible");
}

export function installKeyboardControls(onRestart) {
  document.addEventListener("keydown", (event) => {
    if (event.key === "r" || event.key === "R") {
      onRestart();
      return;
    }
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Tab") return;
    const hotspots = [...document.querySelectorAll(".hotspot")];
    if (!hotspots.length) return;
    const current = hotspots.indexOf(document.activeElement);
    if (event.key === "Tab") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = hotspots[(current + step + hotspots.length) % hotspots.length] || hotspots[0];
    next.focus();
  });
}

export function focusHotspotById(hotspotId) {
  const button = document.querySelector(`[data-hotspot-id="${hotspotId}"]`);
  if (button) button.focus();
}
