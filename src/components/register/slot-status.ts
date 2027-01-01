export function availabilityLabel(slot: {
  closed: boolean;
  available: number;
  taken: number;
}): string {
  if (slot.closed) return "Gesloten";
  if (slot.available === 0) return "Vol";

  return `${slot.available}/${slot.available + slot.taken} vrij`;
}
