// Decorative marks are always paired with a visible trait name.
const marks = {
  presence: '<circle cx="16" cy="16" r="10.5"/><circle cx="16" cy="16" r="5.5"/><circle cx="16" cy="16" r="1.8" fill="currentColor" stroke="none"/>',
  steadiness: '<path d="M4 24c1-3 5-5 12-5s11 2 12 5c0 2-3 3-12 3S4 26 4 24Zm4-9c1-3 5-5 9-5 5 0 8 2 8 5 0 2-4 3-9 3s-8-1-8-3Zm5-9c0-2 3-4 6-4s5 2 4 4c-1 2-3 3-6 3s-4-1-4-3Z"/>',
  attunement: '<path d="M3 11c5 0 7-6 12-6s8 6 14 6M3 18c5 0 7-6 12-6s8 6 14 6M3 25c5 0 7-6 12-6s8 6 14 6"/>',
  authority: '<circle cx="16" cy="16" r="12"/><path d="m22 9-4 10-9 4 4-10Z"/><path d="m13 13 5 6"/>'
};

export function traitIcon(key) {
  return marks[key] ? `<svg class="trait-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${marks[key]}</svg>` : '';
}
