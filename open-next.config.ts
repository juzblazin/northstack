import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache'
import memoryQueue from '@opennextjs/cloudflare/overrides/queue/memory-queue'

export default {
  ...defineCloudflareConfig({ incrementalCache: r2IncrementalCache, queue: memoryQueue }),
  // Run the Next.js compiler directly so `npm run build` (= opennextjs-cloudflare build) does not recurse
  buildCommand: 'next build',
}
