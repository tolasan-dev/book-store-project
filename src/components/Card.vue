<template>
  <div class="card">
    <img :src="book.image" />
    <h3>{{ book.title }}</h3>
    <p>{{ book.author }}</p>
    <p>${{ book.price }}</p>

    <button type="button" class="btn btn-dark rounded-3">
      <router-link :to="`/book/${book.id}`" class="link">
        View Details
      </router-link>
    </button>
  </div>
</template>

<script setup>
defineProps({ book: Object });
</script>

<style scoped>
.card {
  width: 400px;
  padding: 10px;
  border: 1px solid #ddd;
}


img {
  width: 100%;
}
</style>
