<template>
  <div class="container py-4">
    <h1>Query Books (where + orderBy + limit)</h1>

    <!-- 查询条件 -->
    <form @submit.prevent="runQuery" class="row g-3 mb-4">
      <div class="col-auto">
        <label class="form-label">Min ISBN</label>
        <input v-model.number="minIsbn" type="number" class="form-control" />
      </div>

      <div class="col-auto">
        <label class="form-label">Limit</label>
        <input v-model.number="maxRows" type="number" class="form-control" />
      </div>

      <div class="col-auto align-self-end">
        <button class="btn btn-success" type="submit">Run Query</button>
      </div>
    </form>

    <!-- 查询结果 -->
    <ul class="list-group">
      <li
        v-for="b in results"
        :key="b.id"
        class="list-group-item d-flex justify-content-between"
      >
        <span><strong>{{ b.isbn }}</strong> — {{ b.name }}</span>
        <em>{{ b.id }}</em>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { db } from '../Firebase/init'
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs
} from 'firebase/firestore'

/* ------------ 响应式条件 ------------ */
const minIsbn = ref(0)   // where 条件
const maxRows = ref(5)   // limit 条件

/* ------------ 结果集 ------------ */
const results = ref([])

/* ------------ 查询函数 ------------ */
const runQuery = async () => {
  try {
    const q = query(
      collection(db, 'books'),
      where('isbn', '>=', Number(minIsbn.value)),
      orderBy('isbn', 'desc'),
      limit(Number(maxRows.value))
    )

    const snap = await getDocs(q)
    results.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
  } catch (err) {
    console.error('Query error:', err)
  }
}
</script>
