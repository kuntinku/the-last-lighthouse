// The inventory strip at the bottom of the screen.
// One job: what Wren carries, which item is selected, and where each slot sits.
import { ITEM_DEFS } from './world.js';

export const INVENTORY_SLOT_SIZE = 60;
export const INVENTORY_SLOT_GAP = 10;

export function inventorySlots(world) {
  const slots = [];
  const startX = 140;
  const y = 644;
  world.inventory.forEach((itemId, index) => {
    slots.push({
      itemId,
      name: ITEM_DEFS[itemId].name,
      x: startX + index * (INVENTORY_SLOT_SIZE + INVENTORY_SLOT_GAP),
      y,
      size: INVENTORY_SLOT_SIZE,
      selected: world.selectedItem === itemId,
    });
  });
  return slots;
}

export function slotAtPoint(world, x, y) {
  return inventorySlots(world).find(
    (slot) => x >= slot.x && x <= slot.x + slot.size && y >= slot.y && y <= slot.y + slot.size,
  ) ?? null;
}

// Clicking a slot selects the item; clicking it again puts it away.
export function toggleSelectedItem(world, itemId) {
  world.selectedItem = world.selectedItem === itemId ? null : itemId;
  return world.selectedItem;
}

export function selectedItemName(world) {
  if (!world.selectedItem) return null;
  return ITEM_DEFS[world.selectedItem].name;
}
