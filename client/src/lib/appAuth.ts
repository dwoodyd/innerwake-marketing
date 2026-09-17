/* Inner Wake — public app destinations used by marketing conversion controls. */
export const APP_AUTH_URL = "https://app.innerwake.live/auth";

export type AppPlan = "free" | "pro-monthly" | "pro-annual" | "lifetime";

interface AppAuthOptions {
  /** Short attribution label identifying the originating marketing control. */
  content: string;
  /** A selected plan is retained for the app to continue after account creation. */
  plan?: AppPlan;
}

function buildAppAuthUrl({ content, plan }: AppAuthOptions) {
  const url = new URL(APP_AUTH_URL);
  url.searchParams.set("utm_source", "innerwake.live");
  url.searchParams.set("utm_content", content);

  if (plan) url.searchParams.set("plan", plan);

  return url.toString();
}

export function goToAppAuth(options: AppAuthOptions) {
  window.location.assign(buildAppAuthUrl(options));
}

/**
 * The live app's member entry currently begins at /auth, where it presents
 * its dedicated “I already have an account” sign-in step. No unsupported
 * auth-mode query parameter is sent.
 */
export function goToAppSignIn(content: string) {
  window.location.assign(buildAppAuthUrl({ content }));
}
