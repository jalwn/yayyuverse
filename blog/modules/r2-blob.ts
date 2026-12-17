import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineNuxtModule } from '@nuxt/kit'

const blobModuleSource = `import { createBlobStorage } from "@nuxthub/core/blob";
import { createDriver as createS3Driver } from "@nuxthub/core/blob/drivers/s3";
import { createDriver as createFsDriver } from "@nuxthub/core/blob/drivers/fs";

export { ensureBlob } from "@nuxthub/core/blob";

const hasS3 = Boolean(process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY && process.env.S3_BUCKET);

const driver = hasS3
  ? createS3Driver({
      accessKeyId: process.env.S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
      bucket: process.env.S3_BUCKET,
      region: process.env.S3_REGION || "auto",
      endpoint: process.env.S3_ENDPOINT || undefined
    })
  : createFsDriver({ dir: ".data/blob" });

export const blob = createBlobStorage(driver);
`

export default defineNuxtModule({
  meta: {
    name: 'yayyu-runtime-r2-blob',
  },
  setup(_options, nuxt) {
    nuxt.hook('modules:done', () => {
      const dir = resolve(nuxt.options.rootDir, 'node_modules/@nuxthub/blob')
      mkdirSync(dir, { recursive: true })
      writeFileSync(resolve(dir, 'blob.mjs'), blobModuleSource)
    })
  },
})
