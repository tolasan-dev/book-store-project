<template>
  <div class="container">
    <div class="row">
      <div class="col-4">
        <div v-if="book" class="card p-3 mt-4">
          <h2>{{ book.title }}</h2>
          <img :src="book.image" />

          <p><strong>Author:</strong> {{ book.author }}</p>
          <p><strong>Category:</strong> {{ book.category }}</p>
          <p><strong>Pages:</strong> {{ book.pages }}</p>
          <p><strong>Description:</strong> {{ book.description }}</p>
          <h3>Price: ${{ book.price }}</h3>

          <button class="btn btn-dark">
            <router-link to="/">⬅ Back</router-link>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { books } from "../data/books";

const route = useRoute();
const book = books.find((b) => b.id == route.params.id);
</script>

<style scoped>
img {
  width: 250px;
}
</style>
