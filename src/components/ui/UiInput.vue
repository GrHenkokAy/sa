<template>
  <input
    :value="props.modelValue"
    :disabled="props.isDisabled"
    :placeholder="props.placeholder"
    class="ui-input"
    @input="handleInput"
    @keyup.enter="$emit('enter')"
  />
</template>

<script setup lang="ts">
interface IProps {
  modelValue: string;
  isDisabled?: boolean;
  placeholder?: string;
}

interface IEmit {
  (e: 'update:modelValue', value: string): void;
  (e: 'enter'): void;
}

const props = withDefaults(defineProps<IProps>(), {
  isDisabled: false,
  placeholder: '',
});

const emit = defineEmits<IEmit>();

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
}
</script>

<style scoped lang="scss">
.ui-input {
  width: 100%;
  padding: 12px;
  color: var(--color-white);
  background-color: var(--color-black);
  border: 2px solid var(--color-neon);
  border-radius: 4px;
  font-size: 1rem;
  transition: box-shadow 0.3s ease;

  &:focus {
    outline: none;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &::placeholder {
    color: var(--color-gray);
  }
}
</style>

