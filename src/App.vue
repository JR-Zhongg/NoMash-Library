<template>
  <div class="main-container">
    <header>
      <BHeader />
    </header>

    <main class="main-box">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'
import BHeader from './components/BHeader.vue'

const isAuthenticated = ref(false)

onMounted(() => {
  isAuthenticated.value = sessionStorage.getItem('isAuthenticated') === 'true'
})

window.addEventListener('storage', () => {
  isAuthenticated.value = sessionStorage.getItem('isAuthenticated') === 'true'
})

provide('isAuthenticated', isAuthenticated)
</script>

<style>
.main-container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f8f9fa;
  min-height: 100vh;
  padding-bottom: 2rem;
}
</style>
