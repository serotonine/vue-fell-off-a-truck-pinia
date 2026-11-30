# [Fell off a truck](https://serotonine-vue-feel-off-a-truck.netlify.app/)

## A Vue 3 shopping and blogging Single Page Application built to practice Vue Router and Pinia.
## [The live demo is hosted on Netlify.](https://serotonine-vue-feel-off-a-truck.netlify.app/)


## Features

- Browse products and view product details
- Manage a shopping cart and favorites
- Role-based authentication for customers and editors
- Create, edit, and filter by tag blog posts
- Fetch product data from DummyJSON
- Persist blog data in sessionStorage

## Tech Stack

- Vue3
- Vue Router 4
- Pinia
- lucide icons
- data fetched from https://dummyjson.com/

## Pages

| Page              | Route                   | Auth                   |
|-------------------|-------------------------|------------------------|
| ProductsPage      | `/products`             | public                 |
| ProductDetailPage | `/products/product/:id` | public                 |
| CartPage          | `/cart`                 | customer               |
| FavoritePage      | `/favorites`            | customer               |
| BlogPage          | `/blog/:tag?`           | public (write: editor) |

## Auth & Roles

Two roles: customer and editor.
- Not logged in → redirected to login with ?redirect= to return after login
- Wrong role → auto logout + login with redirect
- editor → can create/edit blog posts
- customer → can access cart and favorites

## Stores
- product.store — product list + product detail (two separate stores)
- cart.store — in-memory cart (add/remove, total)
- favorite.store — favorites stored in a Map
- blog.store — posts with CRUD via sessionStorage (simulates a backend)
- auth.store — user/role, isAuthenticated computed


## Notable components

- BaseDialog — native <dialog> wrapper with Teleport to <main>, exposes closeDialog() via defineExpose.
- BasePostUpdateCreate — create/update post form inside a dialog
- BaseToggleFavoriteBtn — heart button to add/remove favorites

# Vue doc

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
