/**
 * Local fork policy. See LOCAL-PATCH.md.
 * When SEARXNG_DISABLE_URL_READ=true, the server exposes no web_url_read tool
 * so it can be used as a search-only MCP alongside a separate page reader.
 */
export function isUrlReadDisabled(): boolean {
  return process.env.SEARXNG_DISABLE_URL_READ === "true";
}
