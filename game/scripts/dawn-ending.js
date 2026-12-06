import { showDialogueLine } from "./sela-dialogue.js";

export function playDawnDeliveryEnding(state, onRestart) {
  const tip = document.querySelector("#cursor-tip");
  tip.classList.remove("is-visible");
  tip.textContent = "";
  const line = state.sealOpened
    ? "The moths carry the letter up. Sela remembers the broken seal, and the confession that mended it."
    : "The moths carry the sealed letter into dawn. Sela remembers the unbroken seal.";
  showDialogueLine("Sela", line, [{ label: "Play again", onChoose: onRestart }]);
  document.querySelector("#objective-text").textContent = "Delivered. The flooded city wakes below.";
}
