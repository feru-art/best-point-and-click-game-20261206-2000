import { createStoryState, objectiveForState, rememberSealChoice } from "./story-memory.js";
import { drawPaintedRooftop } from "./scene-renderer.js";
import { defineRooftopHotspots, renderHotspots } from "./rooftop-hotspots.js";
import { renderInventoryStrip, selectInventoryItem, selectedItemLabel } from "./inventory-items.js";
import { showConfessionChoice, showDialogueLine, showSealChoice, showSelaMemoryLine } from "./sela-dialogue.js";
import { askSelaForMothKey, feedMothsWithMoonseed, readReturnedLetterBoard, sendSealedLetter, takeMoonseedFromVine, unlockMothGate } from "./moth-gate-puzzle.js";
import { installKeyboardControls, showHotspotTooltip } from "./cursor-and-keyboard.js";
import { playDawnDeliveryEnding } from "./dawn-ending.js";

const canvas = document.querySelector("#painted-scene");
const ctx = canvas.getContext("2d");
let state = createStoryState();
let walkTimer = null;
let lastHotspot = null;
let lastHotspotButton = null;

function refreshGame() {
  drawPaintedRooftop(ctx, state);
  document.querySelector("#objective-text").textContent = objectiveForState(state);
  renderInventoryStrip(state, chooseInventoryItem);
  if (state.ending) {
    showHotspotTooltip(null, null, "");
  } else if (lastHotspot) {
    showHotspotTooltip(lastHotspot, lastHotspotButton, selectedItemLabel(state));
  }
  window.__moonseedPostState = { ...state };
}

function chooseInventoryItem(itemId) {
  selectInventoryItem(state, itemId);
  if (itemId === "letter" && !state.sealChoiceMade) {
    showSealChoice(keepSeal, peekAtLetter);
  } else if (itemId === "letter") {
    showDialogueLine("Nara", state.sealOpened ? "The letter is open. Sela will remember that." : "The seal is whole. Sela will remember that.");
  } else if (itemId === "moonseed") {
    showDialogueLine("Nara", "Moonseed selected. The feeder by the moth gate is waiting.");
  } else if (itemId === "key") {
    showDialogueLine("Nara", "Brass moth key selected. It fits the gate lock.");
  }
  refreshGame();
}

function keepSeal() {
  rememberSealChoice(state, false);
  showDialogueLine("Nara", "I will keep the seal whole. Sela can judge me by that.");
  refreshGame();
}

function peekAtLetter() {
  rememberSealChoice(state, true);
  showDialogueLine("Nara", "One line. Only one line. The seal gives way with a soft tear.");
  refreshGame();
}

function confessToSela() {
  state.confessed = true;
  showDialogueLine("Sela", "I remember the seal, and I remember that you confessed. Feed the moths first.");
  refreshGame();
}

function walkCourierToHotspot(hotspot, afterWalk) {
  const startX = state.naraX;
  const targetX = hotspot.walkX;
  const started = performance.now();
  if (walkTimer) cancelAnimationFrame(walkTimer);
  function step(now) {
    const t = Math.min(1, (now - started) / 420);
    state.naraX = startX + (targetX - startX) * t;
    drawPaintedRooftop(ctx, state);
    if (t < 1) {
      walkTimer = requestAnimationFrame(step);
    } else {
      walkTimer = null;
      afterWalk();
      refreshGame();
    }
  }
  walkTimer = requestAnimationFrame(step);
}

function activateHotspot(hotspot) {
  if (state.ending) {
    playDawnDeliveryEnding(state, restartGame);
    return;
  }
  walkCourierToHotspot(hotspot, () => {
    if (hotspot.id === "board") {
      showDialogueLine("Nara", readReturnedLetterBoard(state));
    } else if (hotspot.id === "vine") {
      showDialogueLine("Nara", takeMoonseedFromVine(state));
    } else if (hotspot.id === "sela") {
      state.talkedToSela = true;
      if (state.sealOpened && !state.confessed) {
        showConfessionChoice(confessToSela);
      } else if (state.sealChoiceMade) {
        showDialogueLine("Sela", askSelaForMothKey(state));
      } else {
        showSelaMemoryLine(state);
      }
    } else if (hotspot.id === "gate") {
      useMothGate();
    }
  });
}

function useMothGate() {
  if (state.selectedItem === "moonseed" || !state.mothsFed) {
    const line = feedMothsWithMoonseed(state);
    showDialogueLine(state.mothsFed ? "Sela" : "Nara", line);
    if (state.mothsFed && !state.hasBrassKey) {
      showDialogueLine("Sela", "I remember the seal, Nara. The moths are calm. Ask me for the key.");
    }
    return;
  }
  if (!state.gateOpen) {
    showDialogueLine("Nara", unlockMothGate(state));
    return;
  }
  showDialogueLine("Sela", sendSealedLetter(state));
  if (state.ending) playDawnDeliveryEnding(state, restartGame);
}

function focusHotspot(hotspot, button) {
  lastHotspot = hotspot;
  lastHotspotButton = hotspot ? button : null;
  showHotspotTooltip(hotspot, button, selectedItemLabel(state));
}

function restartGame() {
  state = createStoryState();
  lastHotspot = null;
  lastHotspotButton = null;
  showSealChoice(keepSeal, peekAtLetter);
  refreshGame();
}

renderHotspots(defineRooftopHotspots(), activateHotspot, focusHotspot);
document.querySelector("#restart-button").addEventListener("click", restartGame);
installKeyboardControls(restartGame);
restartGame();
