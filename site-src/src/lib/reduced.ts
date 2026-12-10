/* One global reduced-motion check. Every island reads this and renders its final state. */
export const reduced: boolean =
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
