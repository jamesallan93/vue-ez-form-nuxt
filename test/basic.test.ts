import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

describe('ssr', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
  })

  it('renders <EzForm> with the component map from ez-form.config.ts', async () => {
    const html = await $fetch<string>('/')
    // TextInput only renders if the auto-registered <EzForm> resolved `text`
    // from the global config installed by the module's plugin.
    expect(html).toContain('Full name')
    expect(html).toContain('placeholder="Ada Lovelace"')
    // vue-ez-form passes the field's path as `name` and an SSR-stable `id`.
    expect(html).toContain('name="name"')
    expect(html).toMatch(/<label for="([^"]+-name)"[\s\S]*<input id="\1"/)
  })
})
