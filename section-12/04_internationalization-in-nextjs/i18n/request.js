import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
// This middleware is executed on call http://localhost:3000/hi
export default getRequestConfig(async ({ requestLocale }) => {
  // Typically corresponds to the `[locale]` segment
  const requested = await requestLocale; // hi
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale; // hi

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
