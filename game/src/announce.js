// Screen-reader announcements: the hidden status line gets a short
// sentence on the events that matter, so the game is playable by ear.
export function announce(status, text) {
  if (status) status.textContent = text;
}
