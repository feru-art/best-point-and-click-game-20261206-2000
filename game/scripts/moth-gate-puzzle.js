import { selaTrustsNara } from "./story-memory.js";

export function takeMoonseedFromVine(state) {
  if (state.hasMoonseed) return "The vine has given what it can. The seeds in my pocket smell like rain.";
  state.hasMoonseed = true;
  state.selectedItem = "moonseed";
  return "Moonseed. Warm, bright, and sweet enough to turn a moth's head.";
}

export function readReturnedLetterBoard(state) {
  state.readBoard = true;
  return "Returned letters say the dawn moths follow moonseed scent, not lamplight.";
}

export function askSelaForMothKey(state) {
  if (state.hasBrassKey) return "The brass moth key is already yours. The gate can turn now.";
  if (!state.sealChoiceMade) return "Choose first, Nara. A courier's seal tells me who she is.";
  if (!selaTrustsNara(state)) return "I remember the seal, Nara. It was whole when you took the letter. Tell me true, or the gate stays shut.";
  if (!state.hasMoonseed) return "I trust the seal, but the moths are hungry. Bring moonseed before I lend the key.";
  if (!state.mothsFed) return "I remember the seal, Nara. Feed the moths first.";
  state.hasBrassKey = true;
  state.selectedItem = "key";
  return "The moths are calm, and I remember the seal. Take the brass moth key.";
}

export function feedMothsWithMoonseed(state) {
  if (!state.hasMoonseed) return "The feeder is empty. The moths circle, hungry and unsure.";
  if (state.mothsFed) return "The moths are already tasting the moonseed scent.";
  state.mothsFed = true;
  state.selectedItem = state.hasBrassKey ? "key" : null;
  return "The moths settle. Their wings make a soft, paper rain.";
}

export function unlockMothGate(state) {
  if (!state.mothsFed) return "The gate will not open for hungry moths. They need moonseed first.";
  if (!state.hasBrassKey) return "The lock is brass and patient. Sela keeps the moth key.";
  state.gateOpen = true;
  return "The brass key turns. Dawn air rushes through the gate.";
}

export function sendSealedLetter(state) {
  if (!state.gateOpen) return unlockMothGate(state);
  state.ending = true;
  state.selectedItem = null;
  return state.sealOpened
    ? "The moths carry the letter up. Sela watches the broken seal go, and nods once."
    : "The moths carry the sealed letter into dawn, exactly as promised.";
}
