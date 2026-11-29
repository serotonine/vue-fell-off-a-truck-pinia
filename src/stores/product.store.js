/*
 * ref => state,
 * computed => getters,
 * functions => actions.
 * Must return everything.
 */
// COMPOSITION API //
import { defineStore } from "pinia";
import { ref } from "vue";
import { PRODUCTS_URL, CATEGORIES_LIST_URL } from "@/config.js";

// Products Page Store.
export const useProductStore = defineStore("product", () => {
  // States.
  const error = ref(null);
  const isLoading = ref(false);
  const products = ref(null);
  const categories = ref(new Set());
  // Actions.
  const getProducts = (data) => {
    return data.map((product) => {
      const { id, title, price, thumbnail, tags } = product;
      return { id, title, price, thumbnail, tags };
    });
  };
  const setCategories = async () => {
    if(!categories.value.size){
      try{
        const response = await fetch(CATEGORIES_LIST_URL);
        if(!response.ok){
           throw new Error(response.status);
        }
        const categoriesList = await response.json();
        categoriesList.forEach((cat)=> categories.value.add(cat));
      }
      catch(err){
         error.value = err.message;
      }
    }
  };

  const loadProducts = async (category = null) => {
    isLoading.value = true;
    const url =
      typeof category === "string"
        ? `${PRODUCTS_URL}/category/${category}`
        : `${PRODUCTS_URL}?limit=300&sortBy=title`;
    try {
      /* ?sortBy=tags&order=asc */
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(response.status);
      }
      const data = await response.json();
      products.value = getProducts(data?.products);
      /*       setCategories(data?.products);
       */
    } catch (err) {
      error.value = err.message;
    } finally {
      isLoading.value = false;
    }
  };
  return { error, isLoading, products, categories, loadProducts,  setCategories  };
});

// Product Detail Page Store.
export const useProductDetailStore = defineStore("productDetail", () => {
  const error = ref(null);
  const isLoading = ref(false);
  const product = ref(null);

  const loadProductDetail = async (productId) => {
    // Reset product to avoid space sync whith the product image.
    product.value = null;
    isLoading.value = true;
    error.value = null;
    try {
      const response = await fetch(`${PRODUCTS_URL}/${productId}`);
      if (!response.ok) {
        throw new Error(response.status);
      }
      const data = await response.json();
      product.value = data;
    } catch (err) {
      error.value = err.message;
    } finally {
      isLoading.value = false;
    }
  };
  return { error, isLoading, product, loadProductDetail};
});
