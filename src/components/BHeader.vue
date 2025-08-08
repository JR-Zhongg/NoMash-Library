<script setup>
import { inject } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 从 App.vue 中获取响应式登录状态（via provide）
const isAuthenticated = inject('isAuthenticated')

const logout = () => {
  sessionStorage.removeItem('isAuthenticated')
  isAuthenticated.value = false
  router.push('/login')
}
</script>

<template>
  <div class="container">
    <header class="d-flex justify-content-between align-items-center py-3">
      <!-- 左侧导航菜单 -->
      <ul class="nav nav-pills">
        <li class="nav-item">
          <router-link to="/" class="nav-link" active-class="active">
            Home (Week 5)
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/about" class="nav-link" active-class="active">
            About
          </router-link>
        </li>
        <!-- 新增 Firebase 登录链接 -->
        <li class="nav-item">
          <router-link to="/firebase-signin" class="nav-link" active-class="active">
            Firebase Login
          </router-link>
        </li>
        <!-- 新增 Firebase 注册链接 -->
        <li class="nav-item">
          <router-link to="/FireRegister" class="nav-link" active-class="active">
            Firebase Register
          </router-link>
        </li>
        <!-- 新增 AddBook 页面链接 -->
        <li class="nav-item">
          <router-link to="/addbook" class="nav-link" active-class="active">
            Add Book
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/querybooks" class="nav-link" active-class="active">
            Query Books
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/CountBookAPI" class="nav-link" active-class="active">
            CountBookAPI
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/WeatherCheck" class="nav-link" active-class="active">
            Get Weather
          </router-link>
        </li>
      </ul>

      <!-- 右侧：登录 / 登出 -->
      <div>
        <router-link
          v-if="!isAuthenticated"
          to="/login"
          class="btn btn-outline-primary me-2"
        >
          Login
        </router-link>

        <button
          v-else
          class="btn btn-outline-danger"
          @click="logout"
        >
          Logout
        </button>
      </div>
    </header>
  </div>
</template>

<style scoped>
.b-example-divider {
  height: 3rem;
  background-color: rgba(0, 0, 0, 0.1);
  border: solid rgba(0, 0, 0, 0.15);
  border-width: 1px 0;
  box-shadow:
    inset 0 0.5em 1.5em rgba(0, 0, 0, 0.1),
    inset 0 0.125em 0.5em rgba(0, 0, 0, 0.15);
}

.form-control-dark {
  color: #fff;
  background-color: var(--bs-dark);
  border-color: var(--bs-gray);
}
.form-control-dark:focus {
  color: #fff;
  background-color: var(--bs-dark);
  border-color: #fff;
  box-shadow: 0 0 0 0.25rem rgba(255, 255, 255, 0.25);
}

.bi {
  vertical-align: -0.125em;
  fill: currentColor;
}

.text-small {
  font-size: 85%;
}

.dropdown-toggle {
  outline: 0;
}
</style>
