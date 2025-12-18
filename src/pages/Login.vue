<template>
  <div class="page">
    <div class="card">
      <h2 class="title">Welcome Back</h2>

      <form @submit.prevent="handleLogin" class="form">
        <div class="form-group">
          <label>Email</label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@example.com"
          />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input
            v-model="password"
            type="password"
            required
            placeholder="••••••••"
          />
        </div>

        <div class="options">
          <label class="remember">
            <input v-model="remember" type="checkbox" />
            Remember me
          </label>
          <a href="#" class="link">Forgot password?</a>
        </div>

        <button type="submit" class="btn">Sign In</button>
      </form>

      <p class="footer">
        Don't have an account?
        <a href="#" class="link">Sign up</a>
      </p>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const remember = ref(false)

const STATIC_TOKEN = "BOOK_STORE_LOGIN_TOKEN"

function handleLogin() {
  // simple check
  if (email.value === "admin@example.com" && password.value === "123456") {
    if (remember.value) {
      localStorage.setItem("token", STATIC_TOKEN)
    } else {
      sessionStorage.setItem("token", STATIC_TOKEN)
    }

    router.push('/')
  } else {
    alert("Invalid email or password")
  }
}
</script>


<style>
/* Page background */
.page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f9fafb, #e5e7eb);
  padding: 16px;
}

/* Card */
.card {
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.08);
}

/* Title */
.title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 32px;
}

/* Form */
.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
}

.form-group input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}

/* Options */
.options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
}

.remember {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #4b5563;
}

.btn {
  width: 100%;
  padding: 12px;
  background: #2563eb;
  color: white;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn:hover {
  background: #1d4ed8;
}

.btn:active {
  transform: scale(0.98);
}

/* Links */
.link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}

/* Footer */
.footer {
  margin-top: 24px;
  text-align: center;
  font-size: 14px;
  color: #6b7280;
}
</style>
