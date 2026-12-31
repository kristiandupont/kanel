import escapeString from "./escapeString";

/** Used for object fields. If the name is illegal Typescript, put it in quotes. */
const escapeFieldName = (name: string): string => {
  // A valid variable declaration can contain several names or statements.
  // Check for a single identifier before testing for reserved words.
  if (/^[$_\p{ID_Start}][$\u200C\u200D\p{ID_Continue}]*$/u.test(name)) {
    try {
      new Function("var " + name);
      return name;
    } catch {
      // Reserved words also need quotes.
    }
  }

  return `'${escapeString(name)}'`;
};

export default escapeFieldName;
