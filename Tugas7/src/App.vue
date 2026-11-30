<script setup>
import { useCartStore } from './stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <div class="container">
    <nav class="navbar">
      <router-link to="/">Beranda Katalog</router-link>
      <router-link to="/cart">
        Keranjang ({{ cartStore.totalItems }})
      </router-link>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  font-family: sans-serif;
  padding: 20px;
}
.navbar {
  display: flex;
  gap: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #eee;
  margin-bottom: 20px;
}
.navbar a {
  text-decoration: none;
  font-weight: bold;
  color: #2c3e50;
}
.navbar a.router-link-active {
  color: #42b883;
}
</style>
