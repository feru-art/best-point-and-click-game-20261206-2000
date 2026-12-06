export function createStoryState() {
  return {
    naraX: 330,
    sealChoiceMade: false,
    sealOpened: false,
    confessed: false,
    readBoard: false,
    hasMoonseed: false,
    mothsFed: false,
    hasBrassKey: false,
    gateOpen: false,
    ending: false,
    selectedItem: null,
    talkedToSela: false,
  };
}

export function rememberSealChoice(state, openedSeal) {
  state.sealChoiceMade = true;
  state.sealOpened = openedSeal;
}

export function selaRecallsSeal(state) {
  if (!state.sealChoiceMade) return "Sela is watching the letter's seal.";
  if (state.sealOpened && !state.confessed) return "Sela remembers the broken seal.";
  if (state.sealOpened && state.confessed) return "Sela remembers the confession, and forgives it.";
  return "Sela remembers the unbroken seal.";
}

export function selaTrustsNara(state) {
  return state.sealChoiceMade && (!state.sealOpened || state.confessed);
}

export function objectiveForState(state) {
  if (state.ending) return "The letter is flying into dawn.";
  if (!state.sealChoiceMade) return "Decide what to do with the letter's seal.";
  if (!state.hasMoonseed) return "Find food the dawn moths will follow.";
  if (!state.mothsFed) return "Feed the moths with moonseed.";
  if (!state.hasBrassKey) return "Ask Sela for the moth key.";
  if (!state.gateOpen) return "Open the moth gate and send the letter.";
  return "Deliver the sealed letter before dawn.";
}
