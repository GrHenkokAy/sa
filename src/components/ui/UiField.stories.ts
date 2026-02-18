import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';

import UiField from './UiField.vue';
import UiInput from './UiInput.vue';
import UiSelect from './UiSelect.vue';

const meta: Meta<typeof UiField> = {
  title: 'Components/UiField',
  component: UiField,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof UiField>;

export const WithInput: Story = {
  args: {
    label: 'E-mail',
  },
  render: (args) => {
    const value = ref('');
    return {
      components: { UiField, UiInput },
      setup() {
        return { args, value };
      },
      template: `
        <UiField v-bind="args">
          <UiInput v-model="value" placeholder="Введите e-mail" />
        </UiField>
      `,
    };
  },
};

export const WithSelect: Story = {
  args: {
    label: 'Маска подсети',
  },
  render: (args) => {
    const value = ref('255.255.255.0');
    const options = ['255.255.255.0', '255.255.0.0', '255.0.0.0'];
    return {
      components: { UiField, UiSelect },
      setup() {
        return { args, value, options };
      },
      template: `
        <UiField v-bind="args">
          <UiSelect v-model="value" :options="options" />
        </UiField>
      `,
    };
  },
};

export const WithoutLabel: Story = {
  args: {},
  render: (args) => {
    const value = ref('');
    return {
      components: { UiField, UiInput },
      setup() {
        return { args, value };
      },
      template: `
        <UiField v-bind="args">
          <UiInput v-model="value" placeholder="Введите текст" />
        </UiField>
      `,
    };
  },
};



