<script setup>
import { ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const products = ref([
  {
    id: 1,
    name: 'Laptop ThinkPad X1',
    description: 'Laptop ringan untuk pemrograman dan kuliah.',
    price: 12500000
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    description: 'Keyboard tactile nyaman untuk coding.',
    price: 650000
  },
  {
    id: 3,
    name: 'Mouse Wireless Silent',
    description: 'Mouse ergonomis tanpa suara klik.',
    price: 250000
  }
])
</script>

<template>
  <div>
    <h2>Katalog Produk</h2>
    <div class="product-grid">
      <ProductCard
        v-for="item in products"
        :key="item.id"
        :product="item"
      />
    </div>
  </div>
</template>

<style scoped>
.product-grid {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 16px;
}
</style>