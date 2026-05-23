export const TOPICS = [
  "Tu ferais quoi si tu n'avais pas peur ?",
  "C'est quoi ton plus grand regret ?",
  "Tu te fais confiance ?",
  "C'est quoi le succès pour toi ?",
  "Qu'est-ce qui te manque en ce moment ?",
  "Tu es qui quand personne ne te regarde ?",
  "C'est quoi une vraie amitié ?",
  "Tu as peur de quoi dans la vie ?",
  "Si tu pouvais tout recommencer, tu changerais quoi ?",
  "Qu'est-ce que tu voudrais qu'on retienne de toi ?",
  "C'est quoi ton plus grand défaut ?",
  "Qu'est-ce qui te rend vraiment heureux ?",
  "Tu préfères être riche ou libre ?",
  "C'est quoi une belle vie pour toi ?",
  "Qu'est-ce que tu ne ferais jamais ?",
  "Qu'est-ce qui compte vraiment dans la vie ?",
] as const;

export const SEGMENT_COLORS = [
  "#F5A623",
  "#F0954A",
  "#E86A50",
  "#D44870",
  "#A84AA0",
  "#7050C8",
  "#5068D4",
  "#4090E0",
  "#3AB0D8",
  "#30B8A8",
  "#38B870",
  "#72BC42",
  "#C8C030",
  "#D89030",
  "#C85840",
  "#C04880",
] as const;

export function getTextColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? "#111111" : "#F0EDE6";
}
