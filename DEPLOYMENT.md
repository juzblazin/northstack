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

Keep the private northstack-leads bucket bound as LEADS_BUCKET on every deployment. The email, source and first signup timestamp are stored only in this bucket. The application uses a deterministic key for repeat submissions and returns HTTP 503 if storage is unavailable. No external newsletter provider is configured. Never give the deployment cache uploader access to subscriber records.

Run these commands on macOS or Linux. The deploy script uses OpenNext's supported `--rclone` cache upload and sets `RCLONE_S3_NO_CHECK_BUCKET=true`, as required for R2 object-only credentials. This avoids its default temporary cache-upload Worker, so the developer does not need permission to create other Workers. It does not configure Cloudflare Workers Builds or change the member's account roles.

Sources: [OpenNext CLI](https://opennext.js.org/cloudflare/cli), [Cloudflare Worker permissions](https://developers.cloudflare.com/workers/authorization/), [R2 authentication](https://developers.cloudflare.com/r2/api/tokens/), [Rclone with R2 object permissions](https://developers.cloudflare.com/r2/examples/rclone/).
