import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered: serve it from static assets without booting the Next server,
// which keeps CPU time low enough for the Workers Free plan.
// This cache is read-only, so revalidation (ISR) needs a different one.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
