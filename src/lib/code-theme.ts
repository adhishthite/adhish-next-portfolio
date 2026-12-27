import { createCssVariablesTheme, type ThemeRegistrationRaw } from "shiki";

/**
 * One theme whose colours are CSS variables, so code follows the site palette
 * and the light/dark switch. The values are in src/app/blog/article.css.
 */
export const codeTheme = createCssVariablesTheme({
  name: "site",
  variablePrefix: "--code-",
  fontStyle: true,
}) as ThemeRegistrationRaw;
