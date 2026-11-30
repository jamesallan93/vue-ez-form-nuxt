# EzForm for Nuxt

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![License][license-src]][license-href]
[![Nuxt][nuxt-src]][nuxt-href]

The official Nuxt module for [vue-ez-form](https://github.com/jamesallan93/vue-ez-form),
the validator-agnostic, component-agnostic Vue 3 form engine. This module is a thin
wrapper: the form engine itself lives in vue-ez-form, so bugs and feature requests for
forms belong there.

<!-- - [🏀 Online playground](https://stackblitz.com/github/jamesallan93/vue-ez-form-nuxt?file=playground%2Fapp.vue) -->
- [📖 &nbsp;Nuxt guide](https://vue-ez-form.pages.dev/guide/nuxt.html)
- [📖 &nbsp;Full documentation](https://vue-ez-form.pages.dev)
- [🧩 &nbsp;vue-ez-form on GitHub](https://github.com/jamesallan93/vue-ez-form)
- [📦 &nbsp;vue-ez-form on npm](https://www.npmjs.com/package/vue-ez-form)

## Features

- 🧩 &nbsp;`<EzForm>` registered globally, no imports
- ⚙️ &nbsp;Your `ez-form.config.ts` installed app-wide automatically
- 🪄 &nbsp;`useFormEngine` and `defineEzFormConfig` auto-imported
- 🖥 &nbsp;SSR-ready

## Quick Setup

```bash
npx nuxt module add @vue-ez-form/nuxt
```

Map each field `type` to one of your input components in `ez-form.config.ts`, next to
your `app.vue` (in Nuxt 4, inside `app/`):

```ts
// app/ez-form.config.ts
import TextInput from './components/TextInput.vue'

export default defineEzFormConfig({
  components: {
    text: TextInput,
  },
})
```

Then render a form anywhere:

```vue
<script setup lang="ts">
import type { FormSchema } from 'vue-ez-form'

const schema: FormSchema = {
  fields: {
    name: { type: 'text', name: 'name', label: 'Full name' },
  },
}
</script>

<template>
  <EzForm :schema="schema" @submit="console.log($event)" />
</template>
```

See the [vue-ez-form docs](https://vue-ez-form.pages.dev/guide/) for schemas, validation,
groups, arrays and slots. Everything there works the same in Nuxt.

## Options

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@vue-ez-form/nuxt'],
  ezForm: {
    configPath: '~/ez-form.config', // where your config file lives
    componentName: 'EzForm',        // or false to import `Form` yourself
    autoImports: true,              // useFormEngine, defineEzFormConfig, distributeColumns
  },
})
```

The component map lives in its own file rather than in `nuxt.config.ts` because Nuxt
module options are serialized at build time and cannot hold Vue components. If the file
does not exist, no global config is installed and each `<EzForm>` uses its own
`component-map` prop.

## Contribution

<details>
  <summary>Local development</summary>
  
  ```bash
  # Install dependencies
  npm install
  
  # Generate type stubs
  npm run dev:prepare
  
  # Develop with the playground
  npm run dev
  
  # Build the playground
  npm run dev:build
  
  # Run ESLint
  npm run lint
  
  # Run Vitest
  npm run test
  npm run test:watch
  
  # Release new version
  npm run release
  ```

</details>


<!-- Badges -->
[npm-version-src]: https://img.shields.io/npm/v/@vue-ez-form/nuxt/latest.svg?style=flat&colorA=020420&colorB=00DC82
[npm-version-href]: https://npmjs.com/package/@vue-ez-form/nuxt

[npm-downloads-src]: https://img.shields.io/npm/dm/@vue-ez-form/nuxt.svg?style=flat&colorA=020420&colorB=00DC82
[npm-downloads-href]: https://npm.chart.dev/@vue-ez-form/nuxt

[license-src]: https://img.shields.io/npm/l/@vue-ez-form/nuxt.svg?style=flat&colorA=020420&colorB=00DC82
[license-href]: https://npmjs.com/package/@vue-ez-form/nuxt

[nuxt-src]: https://img.shields.io/badge/Nuxt-020420?logo=nuxt
[nuxt-href]: https://nuxt.com
