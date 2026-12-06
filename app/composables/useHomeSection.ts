import type { RouteLocationRaw } from "vue-router";

/**
 * Link to a section of the home page (e.g. "#contact") that also works from
 * other pages such as /privacy: it points at the localised home path plus the hash.
 */
export function useHomeSection() {
  const localePath = useLocalePath();
  return (hash: `#${string}`): RouteLocationRaw => ({ path: localePath("/"), hash });
}
