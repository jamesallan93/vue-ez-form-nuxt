<script setup lang="ts">
defineProps<{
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
    <label v-if="label">{{ label }}<span v-if="required">*</span></label>
    <input
      v-model="modelValue"
      :placeholder="placeholder"
      :aria-invalid="!!error"
      @blur="$emit('blur')"
    >
    <p v-if="error">
      {{ error }}
    </p>
  </div>
</template>
