import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache'

export default {
  ...defineCloudflareConfig({ incrementalCache: r2IncrementalCache }),
  // Run the Next.js compiler directly so `npm run build` (= opennextjs-cloudflare build) does not recurse
  buildCommand: 'next build',
}
