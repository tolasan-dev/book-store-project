<template>
  <!-- Header -->
  <header class="border-bottom py-3">
    <div class="container d-flex justify-content-between align-items-center">
      <span class="fs-3 fw-bold">Bookstore</span>

      <div>
        <!-- LOGIN (show only if NOT logged in) -->
        <router-link
          v-if="!isLoggedIn"
          to="/login"
          class="btn btn-primary btn-login"
        >
          Login
        </router-link>

        <!-- LOGOUT (show only if logged in) -->
        <button v-if="isLoggedIn" class="btn btn-danger" @click="handleLogout">
          Logout
        </button>
      </div>
    </div>
  </header>

  <div class="container py-4">
    <h1 class="mb-4 text-center pb-3">Discover Book</h1>

    <div class="books">
      <Card v-for="book in books" :key="book.id" :book="book" />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { books } from "../data/books";
import Card from "@/components/Card.vue";

const router = useRouter();
const STATIC_TOKEN = "BOOK_STORE_LOGIN_TOKEN";

const isLoggedIn = computed(() => {
  return (
    localStorage.getItem("token") === STATIC_TOKEN ||
    sessionStorage.getItem("token") === STATIC_TOKEN
  );
});

function handleLogout() {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
  router.push("/login");
}
</script>

<style scoped>
.books {
  display: flex;
  gap: 20px;
}

.btn-login {
  width: 120px;
}
</style>
