export function defineRooftopHotspots() {
  return [
    defineReturnedLetterBoardHotspot(),
    defineMoonseedVineHotspot(),
    defineSelaHotspot(),
    defineMothGateHotspot(),
  ];
}

export function defineReturnedLetterBoardHotspot() {
  return {
    id: "board",
    label: "Board",
    tooltip: "Read returned-letter board",
    walkX: 380,
    left: "29%",
    top: "42%",
    width: "12%",
    height: "15%",
  };
}

export function defineMoonseedVineHotspot() {
  return {
    id: "vine",
    label: "Moonseed vine",
    tooltip: "Take moonseed",
    walkX: 520,
    left: "42%",
    top: "28%",
    width: "16%",
    height: "38%",
  };
}

export function defineSelaHotspot() {
  return {
    id: "sela",
    label: "Sela",
    tooltip: "Talk to Sela",
    walkX: 600,
    left: "52%",
    top: "48%",
    width: "9%",
    height: "24%",
  };
}

export function defineMothGateHotspot() {
  return {
    id: "gate",
    label: "Gate",
    tooltip: "Use moth gate",
    walkX: 790,
    left: "60%",
    top: "32%",
    width: "26%",
    height: "36%",
  };
}

export function renderHotspots(hotspots, onActivateHotspot, onFocusHotspot) {
  const layer = document.querySelector("#hotspot-layer");
  layer.innerHTML = "";
  for (const hotspot of hotspots) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `hotspot hotspot-${hotspot.id}`;
    button.dataset.hotspotId = hotspot.id;
    button.style.left = hotspot.left;
    button.style.top = hotspot.top;
    button.style.width = hotspot.width;
    button.style.height = hotspot.height;
    button.setAttribute("aria-label", hotspot.tooltip);
    button.innerHTML = `<span>${hotspot.label}</span>`;
    button.addEventListener("click", () => onActivateHotspot(hotspot));
    button.addEventListener("mouseenter", () => onFocusHotspot(hotspot, button));
    button.addEventListener("focus", () => onFocusHotspot(hotspot, button));
    button.addEventListener("mouseleave", () => onFocusHotspot(null, button));
    button.addEventListener("blur", () => onFocusHotspot(null, button));
    layer.append(button);
  }
}
