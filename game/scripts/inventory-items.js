const itemIcons = {
  letter: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="12" width="36" height="26" rx="3" fill="#fff7e6" stroke="#c98a4b" stroke-width="3"/><path d="M7 14 L24 28 L41 14" fill="none" stroke="#c98a4b" stroke-width="3"/><circle cx="24" cy="29" r="5" fill="#b23a48"/></svg>',
  moonseed: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="#fff3b0" stroke="#c98a4b" stroke-width="3"/><circle cx="19" cy="20" r="5" fill="#c98a4b"/><path d="M24 8 C28 2 34 3 38 7 C32 10 27 11 24 8Z" fill="#3fa35f"/></svg>',
  key: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="24" r="9" fill="none" stroke="#ffd98a" stroke-width="5"/><path d="M24 24 H42 M36 24 V34 M42 24 V31" stroke="#ffd98a" stroke-width="5" stroke-linecap="round"/></svg>',
};

export function inventoryItemsForState(state) {
  const items = [{ id: "letter", label: state.sealOpened ? "Opened letter" : "Sealed letter" }];
  if (state.hasMoonseed) items.push({ id: "moonseed", label: "Moonseed" });
  if (state.hasBrassKey) items.push({ id: "key", label: "Brass moth key" });
  return items;
}

export function renderInventoryStrip(state, onSelectItem) {
  const strip = document.querySelector("#inventory-strip");
  strip.innerHTML = '<span class="inventory-label">Inventory</span>';
  for (const item of inventoryItemsForState(state)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "inventory-item";
    button.dataset.itemId = item.id;
    button.setAttribute("aria-label", `Select ${item.label}`);
    if (state.selectedItem === item.id) button.classList.add("is-selected");
    button.innerHTML = `${itemIcons[item.id]}<span>${item.label}</span>`;
    button.addEventListener("click", () => onSelectItem(item.id));
    strip.append(button);
  }
}

export function selectInventoryItem(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  return state.selectedItem;
}

export function selectedItemLabel(state) {
  const item = inventoryItemsForState(state).find((entry) => entry.id === state.selectedItem);
  return item ? item.label : "";
}
