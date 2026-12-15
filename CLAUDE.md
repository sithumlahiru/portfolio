# Portfolio site (sithum.design)

Static site served straight from the repo root by Cloudflare (see `wrangler.jsonc`). There is no build step. Files listed in `.assetsignore` are kept off the public site, so add any new non-site file there, or it gets published.

## Two computers, one repo

This repo is edited from two Macs (Sithum's and his wife's). GitHub (`origin/main`) is the source of truth. Pushing to `main` deploys to production.

- **Start of every session:** run `git pull` before making any change. If there are uncommitted local changes, mention them before pulling.
- **End of a piece of work:** commit and push to `origin/main` once the user confirms, so the other computer can pick it up. Don't leave finished work unpushed.
- If a push is rejected because the remote moved on, run `git pull --rebase`, resolve any conflicts, check the site still works, then push again.
- Bigger or experimental changes go on a branch, not `main`, because `main` is live.

## Local preview

`.claude/launch.json` runs `python3 -m http.server 4321` from the repo root. Open http://127.0.0.1:4321.
