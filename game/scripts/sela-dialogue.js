export function showDialogueLine(speaker, line, choices = []) {
  document.querySelector("#dialogue-speaker").textContent = speaker;
  document.querySelector("#dialogue-line").textContent = line;
  const choiceBox = document.querySelector("#dialogue-choices");
  choiceBox.innerHTML = "";
  for (const choice of choices) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dialogue-choice";
    button.textContent = choice.label;
    button.addEventListener("click", choice.onChoose);
    choiceBox.append(button);
  }
}

export function showSealChoice(onKeepSeal, onPeekAtLetter) {
  showDialogueLine(
    "Nara",
    "The seal is warm from my hand. If I keep it whole, Sela may trust me. If I peek, she will know.",
    [
      { label: "Keep the seal", onChoose: onKeepSeal },
      { label: "Peek at the letter", onChoose: onPeekAtLetter },
    ],
  );
}

export function showSelaMemoryLine(state) {
  if (!state.sealChoiceMade) {
    showDialogueLine("Sela", "Choose first, Nara. A courier's seal tells me who she is.");
    return;
  }
  if (state.sealOpened && !state.confessed) {
    showDialogueLine("Sela", "I remember the seal, Nara. It was whole when you took the letter. Tell me true, or the gate stays shut.");
    return;
  }
  if (state.sealOpened && state.confessed) {
    showDialogueLine("Sela", "I remember the seal, and I remember that you confessed. Feed the moths first.");
    return;
  }
  showDialogueLine("Sela", "I remember the seal, Nara. Feed the moths first.");
}

export function showConfessionChoice(onConfess) {
  showDialogueLine(
    "Sela",
    "I remember the seal, Nara. It was whole when you took the letter. Tell me true, or the gate stays shut.",
    [{ label: "Confess: I peeked", onChoose: onConfess }],
  );
}
