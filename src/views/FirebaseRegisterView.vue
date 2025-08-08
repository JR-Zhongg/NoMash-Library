<template>
  <h1>Create an Account</h1>
  <p><input v-model="email"        placeholder="Email"    /></p>
  <p><input v-model="password"     placeholder="Password" type="password" /></p>

  <!-- 角色下拉框 -->
  <p>
    <select v-model="role">
      <option value="member">Member</option>
      <option value="admin">Admin</option>
    </select>
  </p>

  <p><button @click="register">Register & Save</button></p>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../main.js";          // ← 从 main.js 导出

const email = ref(""), password = ref(""), role = ref("member");
const auth = getAuth(), router = useRouter();

const register = async () => {
  try {
    const { user } = await createUserWithEmailAndPassword(auth, email.value, password.value);
    // 将角色写入 Firestore: users/<uid> 文档
    await setDoc(doc(db, "users", user.uid), { role: role.value });
    console.log("Register OK, role =", role.value);
    router.push("/firebase-signin");
  } catch (e) {
    console.log(e.code);
  }
};
</script>
