# Parity Outlier Detector - Vue 3 Assessment

This project is a Vue 3 application built to efficiently detect a single parity outlier in a given array of integers. It was developed with a strong focus on clean architecture, performance, and SOLID principles.

## 🚀 Features & Architecture

- **Framework:** Vue 3 (Composition API, `<script setup>`) powered by Vite.
- **Language:** TypeScript for strict type checking and better developer experience.
- **SOLID Principles:** The core business logic (outlier detection algorithm) is strictly separated from the UI components (`src/utils/findOutlier.ts`), adhering to the Single Responsibility Principle.
- **Performance:** The algorithm uses an early-exit strategy (O(N) time complexity) and determines the array's majority parity by inspecting only the first 3 elements.
- **Testing:** Unit tests implemented with Vitest to ensure the algorithm handles all edge cases (including negative numbers and invalid inputs).

---

## 💻 Project Setup (How to run the app)

To run this project locally on your machine, follow these steps:

### 1. Install dependencies
```bash
npm install
```

### 2. Compile and Hot-Reload for Development
```bash
npm run dev
```
*The application will be available in your browser (usually at http://localhost:5173).*

---

## 🧪 Running Unit Tests

To verify the core algorithm against the provided edge cases, run the test suite:
```bash
npm run test:unit
```