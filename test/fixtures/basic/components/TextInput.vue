<script setup lang="ts">
defineProps<{
  id: string
  name: string
  label?: string
  required?: boolean
  error?: string
  placeholder?: string
}>()
defineEmits<{ blur: [] }>()
const modelValue = defineModel<string>()
</script>

<template>
  <div>
    <label
      v-if="label"
      :for="id"
    >{{ label }}<span v-if="required">*</span></label>
    <input
      :id="id"
      v-model="modelValue"
      :name="name"
      :placeholder="placeholder"
      :aria-invalid="!!error"
      @blur="$emit('blur')"
    >
    <p v-if="error">
      {{ error }}
    </p>
  </div>
</template>
