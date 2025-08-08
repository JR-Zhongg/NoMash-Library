// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // 如果你要用认证功能

// 你的 Firebase 配置（复制你提供的配置）
const firebaseConfig = {
  apiKey: "AIzaSyBfOJqWWJjewGAvpkgVqvPTBIoD3FVlVYk",
  authDomain: "assessed-lab-7-6eb3d.firebaseapp.com",
  projectId: "assessed-lab-7-6eb3d",
  storageBucket: "assessed-lab-7-6eb3d.firebasestorage.app",
  messagingSenderId: "1064931891989",
  appId: "1:1064931891989:web:843da759351845964de71c"
};

// 初始化 Firebase
const app = initializeApp(firebaseConfig);

// 导出认证实例（后面要用到登录注册）
const auth = getAuth(app);

export { auth };
