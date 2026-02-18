<template>
  <div class="subnet-calculator">
    <h2 class="subnet-calculator__title">Калькулятор подсетей</h2>

    <div class="subnet-calculator__form">
      <UiField label="IP адрес">
        <UiInput
          v-model="ipAddress"
          placeholder="192.168.1.150"
          :class="{ 'subnet-calculator__input--error': !isValidIp }"
          @enter="handleCalculate"
        />
        <p v-if="!isValidIp && ipAddress" class="subnet-calculator__error">
          Неверный формат IP адреса
        </p>
      </UiField>

      <UiField label="Маска подсети">
        <UiSelect v-model="selectedMask" :options="SUBNET_MASKS" />
      </UiField>

      <UiButton
        layout="primary"
        type="button"
        :is-disabled="!isValidIp || !ipAddress"
        @click="handleCalculate"
      >
        Рассчитать
      </UiButton>
    </div>

    <div v-if="result" class="subnet-calculator__result">
      <h3 class="subnet-calculator__result-title">Результаты расчета</h3>
      <div class="subnet-calculator__result-item">
        <span class="subnet-calculator__result-label">IP адрес:</span>
        <span class="subnet-calculator__result-value">{{ result.ip }}</span>
      </div>
      <div class="subnet-calculator__result-item">
        <span class="subnet-calculator__result-label">Маска подсети:</span>
        <span class="subnet-calculator__result-value">{{ result.mask }}</span>
      </div>
      <div class="subnet-calculator__result-item">
        <span class="subnet-calculator__result-label">Адрес сети:</span>
        <span class="subnet-calculator__result-value">{{ result.networkAddress }}</span>
      </div>
      <div class="subnet-calculator__result-item">
        <span class="subnet-calculator__result-label">Количество возможных адресов:</span>
        <span class="subnet-calculator__result-value">{{ result.addressesCount }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import UiButton from './ui/UiButton.vue';
import UiField from './ui/UiField.vue';
import UiInput from './ui/UiInput.vue';
import UiSelect from './ui/UiSelect.vue';

import { SUBNET_MASKS } from '../constants/subnetMasks';
import { isIpValid } from '../utils/ipValidation';
import { getNetworkAddress, getAddressesCount } from '../utils/networkCalculations';

const ipAddress = ref('');
const selectedMask = ref(SUBNET_MASKS[8]); // По умолчанию 255.255.255.0

const isValidIp = computed(() => {
  if (!ipAddress.value) return true;
  return isIpValid(ipAddress.value);
});

interface CalculationResult {
  ip: string;
  mask: string;
  networkAddress: string;
  addressesCount: number;
}

const result = ref<CalculationResult | null>(null);

function handleCalculate() {
  if (!isValidIp.value || !ipAddress.value) return;

  const networkAddress = getNetworkAddress(ipAddress.value, selectedMask.value);
  const addressesCount = getAddressesCount(selectedMask.value);

  result.value = {
    ip: ipAddress.value,
    mask: selectedMask.value,
    networkAddress,
    addressesCount,
  };
}
</script>

<style scoped lang="scss">
.subnet-calculator {
  max-width: 600px;
  margin: 0 auto;
  padding: 32px;
  background-color: var(--color-black);
  border: 2px solid var(--color-neon);
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);

  &__title {
    margin-bottom: 24px;
    color: var(--color-neon);
    text-align: center;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 32px;
  }

  &__input--error {
    border-color: var(--color-error) !important;
    box-shadow: 0 0 10px rgba(212, 0, 25, 0.5) !important;
  }

  &__error {
    margin: 8px 0 0;
    color: var(--color-error);
    font-size: 0.875rem;
  }

  &__result {
    padding: 24px;
    background-color: rgba(0, 255, 255, 0.05);
    border: 2px solid var(--color-neon);
    border-radius: 4px;
  }

  &__result-title {
    margin-bottom: 16px;
    color: var(--color-neon);
    font-size: 1.25rem;
  }

  &__result-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid rgba(0, 255, 255, 0.2);

    &:last-child {
      border-bottom: none;
    }
  }

  &__result-label {
    color: var(--color-gray);
    font-weight: 700;
  }

  &__result-value {
    color: var(--color-neon);
    font-weight: 700;
  }
}
</style>

