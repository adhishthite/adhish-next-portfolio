import { createCssVariablesTheme, type ThemeRegistrationRaw } from "shiki";

/**
 * One highlighting theme for both colour schemes: every token is a CSS
 * variable, mapped to the --code-* tokens in article.css.
 */
export const codeTheme = createCssVariablesTheme({
  name: "tokens",
  variablePrefix: "--shiki-",
}) as ThemeRegistrationRaw;
