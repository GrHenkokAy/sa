<template>
  <button
    :type="props.type"
    :disabled="props.isDisabled"
    class="ui-button"
    :data-layout="props.layout"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface IProps {
  layout?: 'primary' | 'secondary';
  isDisabled?: boolean;
  type?: 'submit' | 'button';
}

interface IEmit {
  (e: 'click'): void;
}

const props = withDefaults(defineProps<IProps>(), {
  layout: 'primary',
  isDisabled: false,
  type: 'button',
});

defineEmits<IEmit>();
</script>

<style scoped lang="scss">
.ui-button {
  padding: 12px 24px;
  color: var(--color-white);
  background-color: transparent;
  border: 2px solid var(--color-neon);
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &[data-layout='primary'] {
    color: var(--color-black);
    background-color: var(--color-neon);

    &:hover:not(:disabled) {
      background-color: transparent;
      color: var(--color-neon);
      box-shadow: 0 0 15px rgba(0, 255, 255, 0.6);
    }
  }

  &[data-layout='secondary'] {
    color: var(--color-neon);
    background-color: transparent;

    &:hover:not(:disabled) {
      background-color: var(--color-neon);
      color: var(--color-black);
      box-shadow: 0 0 15px rgba(0, 255, 255, 0.6);
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>



