<template>
  <div class="container py-4">
    <div class="header mb-3">
      <h1>WEATHER APP</h1>
      <div class="search-bar">
        <input
          type="text"
          v-model="city"
          placeholder="Enter city name (e.g., Clayton, AU)"
          class="form-control d-inline-block"
          style="max-width: 260px;"
        />
        <button @click="searchByCity" class="btn btn-success ms-2">
          Search
        </button>
        <br /><br />
        <small>Please implement "Search Weather by City".</small>
      </div>
    </div>

    <!-- 主内容 -->
    <main>
      <!-- 加载/错误 -->
      <div v-if="loading">Loading...</div>
      <div v-else-if="error" class="text-danger">{{ error }}</div>

      <!-- 有数据才渲染 -->
      <div v-else-if="weatherData">
        <h2>
          {{ weatherData.name }}, {{ weatherData.sys.country }}
        </h2>
        <div class="d-flex align-items-center gap-3 my-2">
          <img v-if="iconUrl" :src="iconUrl" alt="Weather Icon" />
          <p class="m-0 fs-4">{{ temperature }} °C</p>
        </div>
        <span class="text-capitalize">
          {{ weatherData.weather[0].description }}
        </span>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

// 你的 OpenWeather API Key（实验可直接写死；生产建议用环境变量）
const apikey = '11d91cd47561495067c323c1eca773e8'

/* --------- 状态 --------- */
const city = ref('')
const weatherData = ref(null)
const loading = ref(false)
const error = ref('')

/* --------- 派生值（computed） --------- */
// 直接用 &units=metric 获取摄氏度，显示时四舍五入
const temperature = computed(() =>
  weatherData.value ? Math.round(weatherData.value.main.temp) : null
)

// 图标地址（新地址：img/wn；也可用旧的 img/w）
const iconUrl = computed(() => {
  if (!weatherData.value) return null
  const icon = weatherData.value.weather?.[0]?.icon
  return icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : null
})

/* --------- API 调用封装 --------- */
const fetchWeatherData = async (url) => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await axios.get(url)
    weatherData.value = data
  } catch (e) {
    console.error('Error fetching weather:', e)
    error.value = 'Failed to fetch weather. Please check the city name or try again.'
  } finally {
    loading.value = false
  }
}

/* --------- 当前定位天气 --------- */
const fetchCurrentLocationWeather = () => {
  if (!navigator.geolocation) return
  navigator.geolocation.getCurrentPosition(
    ({ coords: { latitude, longitude } }) => {
      const url =
        `https://api.openweathermap.org/data/2.5/weather` +
        `?lat=${latitude}&lon=${longitude}&appid=${apikey}&units=metric`
      fetchWeatherData(url)
    },
    (err) => {
      console.warn('Geolocation denied or unavailable:', err)
    }
  )
}


const searchByCity = () => {
  if (!city.value) return
  const url =
    `https://api.openweathermap.org/data/2.5/weather` +
    `?q=${encodeURIComponent(city.value)}&appid=${apikey}&units=metric`
  fetchWeatherData(url)
}

/* 挂载后尝试获取当前定位天气 */
onMounted(fetchCurrentLocationWeather)
</script>
