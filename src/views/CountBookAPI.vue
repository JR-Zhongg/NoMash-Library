<template>
  <div class="container py-4">
    <h1>CountBookAPI</h1>

    <div class="mb-3 d-flex gap-2">
      <button class="btn btn-primary" @click="getApiData" :disabled="loading">
        {{ loading ? 'Loading…' : 'Refresh' }}
      </button>
      <span v-if="error" class="text-danger">{{ error }}</span>
    </div>

    <!-- 与任务要求一致的渲染方式 -->
    <div v-if="apiResponse" class="api-response">
      <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
    </div>

    <!-- 也可额外展示统计数据 -->
    <div v-if="!error" class="mt-3">
      <div><strong>Authors Count:</strong> {{ authorsCount }}</div>
      <div><strong>Total Books:</strong> {{ totalBooks }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

/**
 * 关键点：
 *  - Vite/ Vue 中从 src/assets 读取静态文件，前端要先解析出可访问的 URL。
 *  - '?url' 查询参数会让打包器返回构建后的静态资源地址（字符串），再用 fetch 去请求它。
 *  - 若你把文件放在 /public 目录（例如 /public/authors.json），则可以直接 fetch('/authors.json')。
 */
import authorsUrl from '@/assets/json/authors.json?url'

const authors = ref([])
const loading = ref(false)
const error = ref(null)
const apiResponse = ref(null)

const authorsCount = ref(0)
const totalBooks = ref(0)

const calculateStats = () => {
  authorsCount.value = authors.value.length
  totalBooks.value = authors.value.reduce((total, author) => {
    return total + (author.famousWorks?.length || 0)
  }, 0)
}

const getApiData = async () => {
  loading.value = true
  error.value = null

  try {
    // 正确的 fetch 路径：使用上面 import 的 authorsUrl
    const response = await fetch(authorsUrl)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    authors.value = data

    calculateStats()

    // 与任务给出的结构保持一致
    apiResponse.value = {
      success: true,
      data: {
        authorsCount: authorsCount.value,
        totalBooks: totalBooks.value,
        authors: authors.value.map(author => ({
          name: author.name,
          bookCount: author.famousWorks?.length || 0
        }))
      },
      timestamp: new Date().toISOString()
    }
  } catch (err) {
    error.value = `Error loading authors data: ${err.message}`
    console.error('Error loading authors data:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  getApiData()
})

// 若需要在外部调用（例如单元测试），可暴露方法
defineExpose({ getApiData })
</script>
