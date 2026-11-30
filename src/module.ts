import { addComponent, addImports, addPluginTemplate, defineNuxtModule, findPath, useLogger } from '@nuxt/kit'

/** Options for `@vue-ez-form/nuxt`, set under the `ezForm` key in `nuxt.config.ts`. */
export interface ModuleOptions {
  /**
   * Path to the file that default-exports the app-wide EzForm config (the object passed to
   * `defineEzFormConfig`). Nuxt aliases such as `~` and `@` are supported and the extension
   * can be left off. Component maps hold Vue components, which cannot be serialized through
   * `nuxt.config.ts`, so they live in this file instead. When the file does not exist, no
   * global config is installed and each `<EzForm>` uses only its own `component-map` prop.
   * @default '~/ez-form.config'
   */
  configPath: string
  /**
   * Name under which the `Form` component is auto-registered, or `false` to skip
   * registration and import `Form` from `vue-ez-form` yourself.
   * @default 'EzForm'
   */
  componentName: string | false
  /**
   * Whether to auto-import the `vue-ez-form` composables and helpers
   * (`useFormEngine`, `defineEzFormConfig`, `distributeColumns`).
   * @default true
   */
  autoImports: boolean
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@vue-ez-form/nuxt',
    configKey: 'ezForm',
    compatibility: { nuxt: '>=3.0.0' },
  },
  defaults: {
    configPath: '~/ez-form.config',
    componentName: 'EzForm',
    autoImports: true,
  },
  async setup(options, nuxt) {
    const logger = useLogger('@vue-ez-form/nuxt')

    if (options.componentName) {
      addComponent({ name: options.componentName, export: 'Form', filePath: 'vue-ez-form' })
    }

    if (options.autoImports) {
      addImports(
        ['useFormEngine', 'defineEzFormConfig', 'distributeColumns'].map(name => ({ name, from: 'vue-ez-form' })),
      )
    }

    const configFile = await findPath(options.configPath, { extensions: ['.ts', '.mts', '.js', '.mjs'] })
    if (!configFile) {
      if (nuxt.options.dev) {
        logger.info(`No EzForm config found at \`${options.configPath}\`, skipping the global component map.`)
      }
      return
    }

    addPluginTemplate({
      filename: 'ez-form.plugin.mjs',
      getContents: () => [
        `import { defineNuxtPlugin } from '#app'`,
        `import { createEzForm } from 'vue-ez-form'`,
        `import config from ${JSON.stringify(configFile)}`,
        ``,
        `export default defineNuxtPlugin({`,
        `  name: 'ez-form',`,
        `  setup(nuxtApp) {`,
        `    nuxtApp.vueApp.use(createEzForm(config))`,
        `  },`,
        `})`,
      ].join('\n'),
    })
  },
})
