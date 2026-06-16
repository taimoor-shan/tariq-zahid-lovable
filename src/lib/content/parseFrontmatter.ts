// Zero-dependency frontmatter parser.
// Handles the flat key-value YAML used by content collections.
// Keeps gray-matter out of client bundles (~10 lines, ~100 bytes).
export function parseFrontmatter(
  raw: string,
): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };
  const data: Record<string, unknown> = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const kv = line.match(/^(\S[^:]*):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1].trim();
    let value: string = kv[2].trim();
    // Unquote
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return { data, content: match[2] ?? "" };
}
