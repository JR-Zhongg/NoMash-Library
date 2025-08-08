<template>
  <h1>Sign in</h1>
  <p><input v-model="email"    placeholder="Email" /></p>
  <p><input v-model="password" placeholder="Password" type="password" /></p>
  <p><button @click="signin">Sign in via Firebase</button></p>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../main.js";

const email = ref(""), password = ref("");
const auth = getAuth(), router = useRouter();

const signin = async () => {
  try {
    const { user } = await signInWithEmailAndPassword(auth, email.value, password.value);
    // 读取角色
    const snap = await getDoc(doc(db, "users", user.uid));
    const role = snap.data()?.role || "unknown";
    console.log("Login OK! currentUser =", user);
    console.log("Current role =", role);
    // 可根据角色跳转不同页面；这里回主页
    router.push("/");
  } catch (e) {
    console.log(e.code);
  }
};
</script>
