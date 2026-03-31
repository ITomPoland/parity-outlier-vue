<script setup lang="ts">
import { ref } from 'vue'
import InputScreen from './components/InputScreen.vue'
import ResultScreen from './components/ResultScreen.vue'
import { findOutlier } from './utils/findOutlier'

// Application state
// null = we are on the first screen (InputScreen)
// number = we are on the second screen (ResultScreen)
const outlierResult = ref<number | null>(null)
const errorMessage = ref<string>('')

// Function triggered when InputScreen emits the parsed array
const handleSearch = (numbers: number[]) => {
  try {
    errorMessage.value = '' // Clear any previous errors
    outlierResult.value = findOutlier(numbers) // EXECUTE THE ALGORITHM
  } catch (error: any) {
    // Catch and display any errors thrown by the algorithm
    errorMessage.value = error.message
  }
}

// Function to reset the state and go back to the first screen
const handleReset = () => {
  outlierResult.value = null
}
</script>

<template>
  <main class="app-container">
    <InputScreen
      v-if="outlierResult === null"
      @search="handleSearch"
      :error="errorMessage"
    />
    
    <ResultScreen
      v-else
      :result="outlierResult"
      @reset="handleReset"
    />
  </main>
</template>

<style>
/* Global, minimalist styles for the app background */
body {
  margin: 0;
  padding: 0;
  background-color: #fafafa;
}
.app-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: sans-serif;
}
</style>