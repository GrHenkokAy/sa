<template>
  <select
    :value="props.modelValue"
    :disabled="props.isDisabled"
    class="ui-select"
    @change="handleChange"
  >
    <option v-for="option in props.options" :key="option" :value="option">
      {{ option }}
    </option>
  </select>
</template>

<script setup lang="ts">
interface IProps {
  modelValue: string;
  isDisabled?: boolean;
  options: string[];
}

interface IEmit {
  (e: 'update:modelValue', value: string): void;
}

const props = withDefaults(defineProps<IProps>(), {
  isDisabled: false,
});

const emit = defineEmits<IEmit>();

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value);
}
</script>

<style scoped lang="scss">
.ui-select {
  width: 100%;
  padding: 12px;
  color: var(--color-white);
  background-color: var(--color-black);
  border: 2px solid var(--color-neon);
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: box-shadow 0.3s ease;

  &:focus {
    outline: none;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  option {
    color: var(--color-white);
    background-color: var(--color-black);
  }
}
</style>



