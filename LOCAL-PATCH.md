# Local patch: search-only mode

Branch `local/search-only` of the `Elemand3D/mcp-searxng` fork, based on a tag
of the `ihor-sokoliuk/mcp-searxng` upstream. It exists to use the server for
`searxng_web_search` only: page reading goes through a separate Crawl4AI MCP,
so `web_url_read` must not appear in the agent's tool catalog.

## What it changes

The flag is defined in `src/local-patch.ts` and documented in
[CONFIGURATION.md](CONFIGURATION.md#tool-schema). With
`SEARXNG_DISABLE_URL_READ=true`:

- does not register the `web_url_read` tool (it is absent from `tools/list`);
- removes the `web_url_read` follow-up sentence from the `searxng_web_search` description;
- removes `web_url_read` from `capabilities.tools` of the `config://server-config` resource;
- removes the `web_url_read` section, security notes, and usage example from the `help://usage-guide` resource;
- rejects a direct `web_url_read` call as an unknown tool.

When the variable is unset (or any value other than `true`), behavior matches
upstream exactly.

## Build and run

```powershell
npm ci
npm run build
$env:SEARXNG_URL = 'http://127.0.0.1:18000'
$env:SEARXNG_DISABLE_URL_READ = 'true'
node dist/cli.js
```

## Updating from upstream

```powershell
git fetch upstream --tags
git switch local/search-only
git rebase <new upstream tag, e.g. v2.16.1>
# on conflict: fix files, git add <files>, git rebase --continue
npm ci
npm run build
npm test
git push --force-with-lease origin local/search-only
```

Check that the branch contains only our commits on top of upstream:
`git log --oneline upstream/main..local/search-only`.
