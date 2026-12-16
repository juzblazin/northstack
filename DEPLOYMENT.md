# Northstacking deployment

Target: the existing `northstacking` Worker in the client's Cloudflare account. Its custom domains are already connected. The private R2 bucket `northstack-opennext-cache` stores the OpenNext incremental cache; it is not a public media bucket.

## Required access

- An account-owned deployment token with **Individual Workers Editor** for `northstacking` only. Do not add account-wide Workers, R2 Admin, or zone permissions.
- R2 S3 credentials with **Object Read & Write** for `northstack-opennext-cache` only.
- Link that bucket to the Worker as `NEXT_INC_CACHE_R2_BUCKET`.

The credentials were approved and issued on December 15, 2026, and expire on January 14, 2027. The private cache bucket is linked to the Worker. No credentials belong in Git or in public client-side environment variables.

## Build and deploy

Set these environment variables securely in the deployment environment:

| Variable | Value/source |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Worker-scoped deployment token |
| `CLOUDFLARE_ACCOUNT_ID` | Client Cloudflare account ID |
| `CF_ACCOUNT_ID` | Same client account ID, used by OpenNext's R2 upload |
| `R2_ACCESS_KEY_ID` | Bucket-scoped R2 access key ID |
| `R2_SECRET_ACCESS_KEY` | Bucket-scoped R2 secret access key |
| `NEXT_PUBLIC_SITE_URL` | `https://northstacking.com` |

Then run:

```sh
npm ci
npm run build
npm run deploy
```

## Newsletter signups

`POST /api/lead` stores every signup durably in R2 and forwards it to `LEAD_WEBHOOK_URL` when that variable is set on the Worker (any provider endpoint — Mailchimp, Kit, Zapier, etc.). Set it as a Worker variable/secret when the email provider is chosen; it is intentionally not a `NEXT_PUBLIC_*` variable.

**Subscriber storage is kept separate from the application cache** via a dedicated `LEADS_BUCKET` binding. One-time setup on the client account (requires R2 write — the deploy token is Worker-scoped only):

1. Dashboard → R2 → Create bucket: `northstack-leads`
2. Add to `wrangler.jsonc` next to the cache binding:
   ```json
   { "binding": "LEADS_BUCKET", "bucket_name": "northstack-leads" }
   ```
3. Redeploy (`npm run deploy`)

Until the bucket exists, signups fall back to `northstack-opennext-cache` under `leads/` so nothing is lost.

Run these commands on macOS or Linux. The deploy script uses OpenNext's supported `--rclone` cache upload and sets `RCLONE_S3_NO_CHECK_BUCKET=true`, as required for R2 object-only credentials. This avoids its default temporary cache-upload Worker, so the developer does not need permission to create other Workers. It does not configure Cloudflare Workers Builds or change the member's account roles.

Sources: [OpenNext CLI](https://opennext.js.org/cloudflare/cli), [Cloudflare Worker permissions](https://developers.cloudflare.com/workers/authorization/), [R2 authentication](https://developers.cloudflare.com/r2/api/tokens/), [Rclone with R2 object permissions](https://developers.cloudflare.com/r2/examples/rclone/).

## Current review state

This code change is local on `codex/northstacking-cloudflare-scope`. It has not been pushed to the upstream repository. The current live site still serves the original Hello World starter; the application in this repository has not been published by this setup.

Local verification completed: production build (58 static pages), Wrangler deployment dry run, binding type generation, and the deployment CLI's `--rclone` option. The issued Worker token is active and can list Northstacking's versions; access to another Worker was rejected. R2 listing, upload, readback, and cleanup passed with the bucket credentials; access to another bucket returned 403. The full application deployment and live application behavior remain unverified.
