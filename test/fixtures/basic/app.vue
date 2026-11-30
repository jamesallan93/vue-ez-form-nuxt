<script setup lang="ts">
import type { FormSchema } from 'vue-ez-form'

const schema: FormSchema = {
  fields: {
    name: { type: 'text', name: 'name', label: 'Full name', placeholder: 'Ada Lovelace' },
  },
}
</script>

<template>
  <EzForm :schema="schema" />
</template>
