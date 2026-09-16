/* Inner Wake — public app destination used by all acquisition CTAs. */
export const APP_AUTH_URL = "https://app.innerwake.live/auth";

export function goToAppAuth() {
  window.location.assign(APP_AUTH_URL);
}
