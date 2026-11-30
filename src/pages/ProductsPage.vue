<script setup>
import { useProductStore } from "@/stores/product.store.js";
import { storeToRefs } from "pinia";
import { watch, computed, ref , useTemplateRef, nextTick} from "vue";
import { useRoute } from "vue-router";
import BaseProduct from "@/components/product/BaseProduct.vue";
import BaseLoader from "@/components/BaseLoader.vue";
import ProductsByCategory from "@/components/product/ProductsByCategory.vue";

const store = useProductStore();
const { isLoading, error, products } = storeToRefs(store);

const route = useRoute();
const catParam = computed(() => route.params?.categoryId ?? null);
// Load more.
const grid = useTemplateRef('productsGrid')
const minProducts = 10
const maxProducts = ref(minProducts);
const productsToDisplay = computed(() => products.value?.slice(0, maxProducts.value) ?? []);
const loadMore = ()=>{
  // Get the current position
  const index = productsToDisplay.value.length + 1;
  maxProducts.value += minProducts;
  nextTick(()=> grid.value.lastElementChild.scrollIntoView({ behavior: "smooth", block: "start" }));
}

watch(
  catParam,
  (category) => {
    maxProducts.value = minProducts;
    store.loadProducts(category);
  },
  { immediate: true },
);
</script>

<template>
  <section class="wrapper_content">
    <div class="loader">
      <base-loader :error="error" :is-loading="isLoading" />
    </div>
    <div class="products_header">
      <h2>Products ({{ products?.length }})</h2>
      <ProductsByCategory
        v-if="products?.length"
        :currentCategory="catParam"
      ></ProductsByCategory>
    </div>
    <transition name="product" appear>
      <section v-if="products?.length" class="products_grid" ref="productsGrid">
        <BaseProduct
          v-for="product in productsToDisplay"
          :key="product.id"
          :product="product"
        ></BaseProduct>
        <button
          v-if="productsToDisplay.length < products.length"
          class="btn btn-cta btn-load-more"
          @click="loadMore"
        >
          Load more products
        </button>
      </section>
    </transition>
  </section>
</template>

<style scoped>
.btn-load-more {
  grid-column: 1 / -1;
  margin: 0 auto;
}
.product-enter-active,
.product-leave-active {
  transition: opacity 0.5s ease-out;
}

.product-enter-from,
.product-leave-to {
  opacity: 0;
}

</style>
