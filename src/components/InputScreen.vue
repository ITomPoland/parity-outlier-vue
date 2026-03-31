<script setup lang="ts">
import { ref } from 'vue'

// Receive potential error messages from the parent component (App.vue)
defineProps<{ error: string }>()

// Define the 'search' event to emit the parsed array of numbers to the parent
const emit = defineEmits<{
  (e: 'search', numbers: number[]): void
}>()

const inputValue = ref('')

const onSearch = () => {
  // Professional parsing: split by comma, trim spaces, remove empty strings, and convert to numbers
  const parsedNumbers = inputValue.value
    .split(',')
    .map((str) => str.trim())
    .filter((str) => str !== '')
    .map((str) => Number(str))

  // Basic validation (Rule: never trust user input)
  if (parsedNumbers.some(isNaN)) {
    alert('Error: Please enter only numbers separated by commas.')
    return
  }

  // If everything is fine, emit the parsed numbers to App.vue
  emit('search', parsedNumbers)
}
</script>

<template>
  <div class="screen-box">
    <input
      v-model="inputValue"
      type="text"
      placeholder="e.g., 2,4,0,100,4,11,2602,36"
      class="number-input"
    />
    <button @click="onSearch" class="search-btn">Wyszukaj</button>
    
    <p v-if="error" class="error-msg">{{ error }}</p>
  </div>
</template>

<style scoped>
.screen-box {
  border: 1px solid #000;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 320px;
  background: #fff;
}
.number-input {
  width: 100%;
  padding: 8px;
  border: 1px solid #000;
  text-align: center;
  font-size: 16px;
}
.search-btn {
  padding: 8px 32px;
  border: 1px solid #000;
  background: #fff;
  cursor: pointer;
  font-size: 16px;
}
.search-btn:hover {
  background: #f0f0f0;
}
.error-msg {
  color: red;
  font-size: 12px;
  margin: 0;
  text-align: center;
}
</style>