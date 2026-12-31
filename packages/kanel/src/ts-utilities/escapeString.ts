/** Used for single-quoted strings. */
const escapeString = (name: string): string =>
  name
    .replaceAll("\\", "\\\\")
    .replaceAll("'", "\\'")
    .replaceAll("\r", "\\r")
    .replaceAll("\n", "\\n");

export default escapeString;
