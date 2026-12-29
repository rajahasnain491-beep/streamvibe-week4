export function stripHtml(html = "") {
  if (!html) return "No summary available.";
  return html.replace(/<[^>]+>/g, "").trim() || "No summary available.";
}
