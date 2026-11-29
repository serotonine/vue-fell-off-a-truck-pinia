<script setup>
import { useCartStore, euroFormat } from "@/stores/cart.store";
const cart = useCartStore();
const props = defineProps({
  product: { type: Object, required: true },
});
</script>

<template>
  <li class="product_item">
     <router-link
        :to="{ name: 'product-detail', params: { productId: product.id } }"
      >
    <figure class="product_thumb">
      <img :src="product.thumbnail" :alt="product.title" />
    </figure>
  </router-link>
    <div class="product_desc">
      <header>
          <h4><router-link
            :to="{ name: 'product-detail', params: { productId: product.id } }"
          >
           {{ product.title }}
          </router-link></h4>
        <h3>{{ euroFormat.format(product.subtotal) }}</h3>
      </header>
      <h5>
        <i>{{ product.brand }}</i>
      </h5>
      <div class="product_qty">
        <button class="btn btn-cta" @click="cart.addProduct(product)">+</button>
        <span>{{ product.qty }}</span>
        <button class="btn btn-cta" @click="cart.removeProduct(product.id)">
          -
        </button>
      </div>
    </div>
  </li>
</template>