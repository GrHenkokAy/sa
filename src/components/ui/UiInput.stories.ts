import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';

import UiInput from './UiInput.vue';

const meta: Meta<typeof UiInput> = {
  title: 'Components/UiInput',
  component: UiInput,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: 'text',
    },
    isDisabled: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof UiInput>;

export const Default: Story = {
  args: {
    modelValue: '',
    isDisabled: false,
    placeholder: 'Введите текст',
  },
  render: (args) => {
    const value = ref(args.modelValue);
    return {
      components: { UiInput },
      setup() {
        return { args, value };
      },
      template: '<UiInput v-model="value" v-bind="args" />',
    };
  },
};

export const WithValue: Story = {
  args: {
    modelValue: '192.168.1.150',
    isDisabled: false,
    placeholder: 'Введите текст',
  },
  render: (args) => {
    const value = ref(args.modelValue);
    return {
      components: { UiInput },
      setup() {
        return { args, value };
      },
      template: '<UiInput v-model="value" v-bind="args" />',
    };
  },
};

export const Disabled: Story = {
  args: {
    modelValue: '',
    isDisabled: true,
    placeholder: 'Введите текст',
  },
  render: (args) => {
    const value = ref(args.modelValue);
    return {
      components: { UiInput },
      setup() {
        return { args, value };
      },
      template: '<UiInput v-model="value" v-bind="args" />',
    };
  },
};



