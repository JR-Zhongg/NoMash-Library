import 'bootstrap/dist/css/bootstrap.min.css'

/* ---------- Vue & 3rd‑party ---------- */
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'

/* ---------- Firebase 初始化 ---------- */
import { initializeApp }   from 'firebase/app'
import { getAuth }         from 'firebase/auth'
import { getFirestore }    from 'firebase/firestore'

/* Firebase Web‑app 配置 */
const firebaseConfig = {
  apiKey:            'AIzaSyBfOJqWWJjewGAvpkgVqvPTBIoD3FVlVYk',
  authDomain:        'assessed-lab-7-6eb3d.firebaseapp.com',
  projectId:         'assessed-lab-7-6eb3d',
  storageBucket:     'assessed-lab-7-6eb3d.firebasestorage.app',
  messagingSenderId: '1064931891989',
  appId:             '1:1064931891989:web:843da759351845964de71c'
}

/* 初始化 Firebase */
const firebaseApp = initializeApp(firebaseConfig)
const auth = getAuth(firebaseApp)
const db   = getFirestore(firebaseApp)

/* 导出 Firebase 实例（用于其它组件） */
export { auth, db }

/* ---------- 创建并挂载 Vue 应用 ---------- */
const app = createApp(App)

app.use(router)
app.use(PrimeVue, { unstyled: true, pt: Aura })

app.mount('#app')
