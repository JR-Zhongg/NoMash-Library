<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 表单状态
const username = ref('')
const password = ref('')
const error = ref(null)

// 假设的硬编码凭据
const validUsername = 'admin'
const validPassword = '123456'

// 登录状态由全局 App 管理，这里用 sessionStorage 模拟
const login = () => {
  if (username.value === validUsername && password.value === validPassword) {
    sessionStorage.setItem('isAuthenticated', 'true')
    router.push('/about') // 登录成功跳转
  } else {
    error.value = 'Invalid username or password.'
  }
}
</script>

<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h2 class="mb-4 text-center">🔐 Login to Library</h2>
        <form @submit.prevent="login">
          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input
              type="text"
              id="username"
              class="form-control"
              v-model="username"
              required
            />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input
              type="password"
              id="password"
              class="form-control"
              v-model="password"
              required
            />
          </div>

          <div v-if="error" class="text-danger mb-3">{{ error }}</div>

          <button type="submit" class="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
