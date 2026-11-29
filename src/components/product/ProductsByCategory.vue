<script setup>
import { ref, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { useProductStore } from "@/stores/product.store";
import { storeToRefs } from "pinia";
import { capitalize } from "@/utils/utils";
const props = defineProps({
  currentCategory: { type: String, default: null },
});
const router = useRouter();
const productStore = useProductStore();
const { categories } = storeToRefs(productStore);
const catSelect = ref(props.currentCategory);

onMounted(() => {
  console.log("currentCategory", props.currentCategory);
  if (!categories.value.size) {
    productStore.setCategories();
  }
});
watch(() => props.currentCategory,(cat)=> catSelect.value = cat );
// Event.
const sortProducts = () => {
  if (catSelect.value) {
    router.push({
      name: "products-category-route",
      params: { categoryId: catSelect.value },
    });
  } else {
    router.push({
      name: "products-route",
    });
  }
};
</script>
<template>
  <fieldset>
    <select name="categories" v-model="catSelect" @change="sortProducts">
      <option :value="null">All categories</option>
      <option v-for="category in categories" :key="category" :value="category">
        {{ capitalize(category) }}
      </option>
    </select>
  </fieldset>
</template>
<style scoped>
fieldset {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.5em;
  border: none;
  padding: 0 0 1.2em 0;
}
</style>
