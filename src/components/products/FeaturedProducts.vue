<template>
  <div class="container mx-auto py-10">
    <div class="flex flex-col justify-center items-center space-y-4">
      <div 
      v-if="information"
      class="max-w-[20rem] space-y-4">
        <h2 class="text-3xl font-semibold text-center">Productos Destacados</h2>
        <p class="text-center">
          Selección cuidadosa de nuestros productos más populares y nuevos lanzamientos
        </p>
      </div>

      <div
        v-if="isLoading"
        class="text-gray-500"
      >
        Cargando...
      </div>
      <div
        v-else-if="fetchError"
        class="text-red-500"
      >
        {{ fetchError }}
      </div>
      <ul
        v-else
        class="grid grid-cols-3 gap-4"
      >
        <li
          v-for="product in products"
          :key="product.id"
          class="p-3 bg-white rounded flex flex-col hover:shadow-xl transition duration-500"
        >
          <img
            :src="product.images[0]"
            :alt="product.title"
            class="bg-stone-100 mb-2"
          />
          <span class="text-gray-400 text-sm">{{
            product.category[0].toUpperCase() + product.category.slice(1)
          }}</span>
          <span class="font-semibold">{{ product.title }}</span>
          <span class="font-semibold text-lg mt-2">$ {{ product.price }}</span>
        </li>
      </ul>
      <router-link
        to="/products"
        class="px-10 py-2 rounded-md text-sm font-medium border border-stone-300 rounded-md"
        v-if="information"
        >Ver todos los productos</router-link>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'FeaturedProducts',
  props: {
    information: {
      type: Boolean,
      default: false
    },
    filters: {
      type: Object,
      default: () => ({
        category: null,
        priceRange: null,
        limit: 6  
      })
    }
  },
  data: function () {
    return {
      products: [],
      isLoading: false,
      fetchError: null,
    }
  },
  async created() {
    try {
      const response = await axios.get(`https://dummyjson.com/products?limit=${this.filters.limit}`)
      this.products = response.data.products
    } catch (error) {
      this.fetchError = 'Error obteniendo productos'
      console.error(error)
    } finally {
      this.isLoading = false
    }
  },
  computed: {
    formattedCategory() {
      return this.produc
    }
  }
}
</script>

<style></style>
