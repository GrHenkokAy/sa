<template>
  <div class="home-page">
    <SubnetCalculator />
  </div>
</template>

<script setup lang="ts">
import SubnetCalculator from '../components/SubnetCalculator.vue';
</script>

<style scoped lang="scss">
.home-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: var(--color-black);
}
</style>
