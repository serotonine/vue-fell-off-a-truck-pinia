// Stores.
import { useAuthStore } from "./stores/auth.store";
// Components.
import ProductDetailPage from "@/pages/ProductDetailPage.vue";
import ProductsPage from "@/pages/ProductsPage.vue";
import BlogPage from "@/pages/BlogPage.vue";
import BasePostUpdateCreate from "@/components/blog/BasePostUpdateCreate.vue";
import CartPage from "@/pages/CartPage.vue";
import BaseLogin from "@/components/auth/BaseLogin.vue";
import FavoritePage from "@/pages/FavoritePage.vue";

// External function to redirect to login if not authentificated.
function redirectAuth() {
  const authStore = useAuthStore();
  if (!authStore.isAuthenticated) {
    return { name: "login-route" };
  }
}

export const routes = [
  // Redirect example.
  /*
   * With 'redirect' the url change
   * that is the case with 'alias'
   **/
  {
    path: "/cart",
    component: CartPage,
    name: "cart-route",
    meta: { requireAuth: true, roles: ["customer"] },
  },
  {
    path: "/login",
    component: BaseLogin,
    name: "login-route",
    beforeEnter: (to, from) => {
      const authStore = useAuthStore();
      if (authStore.isAuthenticated) {
        return { name: "products-route" };
      }
    },
  },
  // A good way to set the "/products" class "router-link-active"
  {
    path: "/products",
    alias: "/",
    children: [
      { path: "", component: ProductsPage, name: "products-route" },
      { path: "category/:categoryId", component: ProductsPage, name: "products-category-route" },
      {
        path: "product/:productId(\\d+)",
        component: ProductDetailPage,
        name: "product-detail",
        props: true,
      },
    ],
  },

  {
    path: "/favorites",
    component: FavoritePage,
    name: "favorites-route",
    meta: { requireAuth: true, roles: ["customer"] },
  },
  {
    path: "/blog/:tag?",
    component: BlogPage,
    name: "blog-route",
    children: [
      {
        path: "edit/:postId",
        name: "blog-edit-post",
        props: true,
        component: BasePostUpdateCreate,
        meta: { requireAuth: true, roles: ["editor"] },
      },
      {
        path: "add",
        name: "blog-add-post",
        component: BasePostUpdateCreate,
        meta: { requireAuth: true, roles: ["editor"] },
      },
    ],
  },
];
