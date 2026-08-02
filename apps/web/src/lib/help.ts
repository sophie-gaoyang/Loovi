/**
 * Help drawer control channel.
 *
 * Kept out of the component file so editing Help copy hot-reloads instead of
 * forcing a full page refresh.
 */
export const HELP_OPEN_EVENT = "loovi:open-help";

export function openHelp() {
  window.dispatchEvent(new Event(HELP_OPEN_EVENT));
}
