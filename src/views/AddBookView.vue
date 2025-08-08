<template>
  <div class="container py-4">
    <h1>Add New Book</h1>

    <!-- 添加表单 -->
    <form @submit.prevent="addBook" class="mb-4">
      <label class="form-label">ISBN</label>
      <input
        type="number"
        v-model="isbn"
        class="form-control mb-2"
        placeholder="e.g. 9780131103627"
        required
      />

      <label class="form-label">Book Name</label>
      <input
        type="text"
        v-model="name"
        class="form-control mb-3"
        placeholder="The C Programming Language"
        required
      />

      <button class="btn btn-primary" type="submit">Add Book</button>
    </form>

    <!-- 当前书籍列表 -->
    <h2>Current Books</h2>
    <ul class="list-group">
      <li
        v-for="b in books"
        :key="b.id"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        <span>
          <strong>{{ b.isbn }}</strong> — {{ b.name }}
        </span>
        <button
          class="btn btn-sm btn-outline-danger"
          @click="removeBook(b.id)"
        >
          Delete
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../Firebase/init'              // Firebase 初始化
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from 'firebase/firestore'

/* ---------------- 表单字段 ---------------- */
const isbn = ref('')
const name = ref('')

/* ---------------- 书籍列表 ---------------- */
const books = ref([])

/* 拉取 Firestore 中的 books 集合 */
const fetchBooks = async () => {
  const snap = await getDocs(collection(db, 'books'))
  books.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

/* 新增图书 */
const addBook = async () => {
  try {
    if (!isbn.value || isNaN(isbn.value)) {
      alert('ISBN must be a valid number')
      return
    }
    await addDoc(collection(db, 'books'), {
      isbn: Number(isbn.value),
      name: name.value
    })
    isbn.value = ''
    name.value = ''
    await fetchBooks()                   // 刷新列表
    alert('Book added successfully!')
  } catch (err) {
    console.error('Error adding book:', err)
  }
}

/* 删除图书 */
const removeBook = async (id) => {
  try {
    await deleteDoc(doc(db, 'books', id))
    await fetchBooks()                   // 重新同步
  } catch (err) {
    console.error('Error deleting book:', err)
  }
}

onMounted(fetchBooks)
</script>
