<script setup lang="ts">
import type { FormSchema } from 'vue-ez-form'

const schema: FormSchema = {
  fields: {
    name: { type: 'text', name: 'name', label: 'Full name', placeholder: 'Ada Lovelace', required: true },
  },
}

const formRef = useTemplateRef('formRef')
const submitted = ref<Record<string, unknown> | null>(null)
</script>

<template>
  <div>
    <h1>@vue-ez-form/nuxt playground</h1>
    <!-- No import and no component-map prop: both come from the module. -->
    <EzForm
      ref="formRef"
      :schema="schema"
      @submit="submitted = $event"
    />
    <button @click="formRef?.submitForm()">
      Submit
    </button>
    <pre v-if="submitted">{{ submitted }}</pre>
  </div>
</template>
