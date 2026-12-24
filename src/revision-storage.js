export const revisionKey = "vidhwan:revision-cards:v1";
export const revisionLimit = 1024 * 1024;
export const revisionBytes = (cards) => new TextEncoder().encode(JSON.stringify(cards)).byteLength;

function isCard(card) {
  if (!card || typeof card !== "object") return false;
  return (
    typeof card.grade === "number" &&
    typeof card.reviewed === "boolean" &&
    [card.id, card.title, card.subject, card.text, card.source].every(
      (field) => typeof field === "string",
    )
  );
}

export function readRevisionCards(storage) {
  const raw = storage.getItem(revisionKey);
  const parsed = raw ? JSON.parse(raw) : [];
  if (!Array.isArray(parsed) || !parsed.every(isCard))
    throw new Error("Invalid revision card data");
  return parsed;
}

export function writeRevisionCards(storage, cards) {
  if (cards.length === 0) {
    storage.removeItem(revisionKey);
    return true;
  }
  if (revisionBytes(cards) > revisionLimit) return false;
  storage.setItem(revisionKey, JSON.stringify(cards));
  return true;
}
