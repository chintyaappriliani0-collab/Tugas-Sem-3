<script setup>
import { useCartStore } from '../stores/cartStore'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

const handleBuy = () => {
  cartStore.addToCart(props.product)
}
</script>

<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p class="desc">{{ product.description }}</p>
    <p class="price">Rp {{ product.price.toLocaleString('id-ID') }}</p>
    <button @click="handleBuy">Beli Sekarang</button>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  width: 220px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}
.price {
  font-weight: bold;
  color: #2c3e50;
  margin: 10px 0;
}
button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 5px;
  cursor: pointer;
  width: 100%;
}
button:hover {
  background-color: #369870;
}
</style>