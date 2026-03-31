<script setup lang="ts">
// Receive the final result from App.vue
defineProps<{ result: number }>()

// Allow the user to reset the app state
const emit = defineEmits<{
  (e: 'reset'): void
}>()
</script>

<template>
  <div class="screen-box" @click="emit('reset')" title="Click to reset">
    <h1 class="result-text">{{ result }}</h1>
  </div>
</template>

<style scoped>
.screen-box {
  border: 1px solid #000;
  padding: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 320px;
  height: 320px;
  background: #fff;
  cursor: pointer;
  transition: background-color 0.2s;
}
.screen-box:hover {
  background: #fcfcfc;
}
.result-text {
  font-size: 80px;
  margin: 0;
  color: #000;
}
</style>