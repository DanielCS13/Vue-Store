<template>
  <div class="hidden md:block flex-1 max-w-xs mx-4">
    <div class="relative">
      <input
        type="text"
        v-model="searchQuery"
        placeholder="Buscar productos..."
        class="w-full text-black bg-gray-100 border-none rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
      />

      <button 
      v-if="searchQuery"
      @click="searchQuery = ''"
      class="absolute right-2 top-1/2 transform -translate-y-1/2">
        <i class="fa-solid fa-xmark"/>
      </button>
      <button 
      v-else-if="!searchQuery"
      class="absolute right-2 top-1/2 transform -translate-y-1/2">
        <i class="fa-solid fa-magnifying-glass"/>
      </button>

      <!-- Lista de sugerencias -->
      <ul 
        v-if="filteredProducts.length && searchQuery"
        class="absolute bg-white text-black w-full mt-1 rounded-md shadow-lg z-10"
      >
        <li 
          v-for="product in filteredProducts" 
          :key="product.id"
          class="px-4 py-2 hover:bg-gray-200 cursor-pointer"
        >
          <router-link :to="`/products/${product.id}`">
            {{ product.title }}
          </router-link>
        </li>
      </ul>
      <p 
        v-else-if="isLoading && searchQuery" 
        class="absolute bg-white text-gray-600 w-full mt-1 rounded-md shadow-lg z-10 px-4 py-2"
      >
        Buscando productos
      </p>
  
      <p 
        v-else-if="searchQuery && !filteredProducts.length" 
        class="absolute bg-white text-gray-600 w-full mt-1 rounded-md shadow-lg z-10 px-4 py-2"
      >
        No se encontraron productos
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'SearchBarComponent',
  data() {
    return {
      searchQuery: '',
      products: [],
      isLoading: false,
      fetchError: null
    }
  },
  async created() {
    this.isLoading = true
    try {
      const response = await axios.get('https://dummyjson.com/products?limit=20')
      await new Promise(resolve => setTimeout(resolve, 2000))
      this.products = response.data.products
    } catch (error) {
      this.fetchError = 'Error obteniendo productos'
      console.error(error)
    } finally {
      this.isLoading = false
    }
  },
  computed: {
    filteredProducts() {
      if (!this.searchQuery) return []
      return this.products.filter(product =>
        product.title.toLowerCase().includes(this.searchQuery.toLowerCase())
      )
    }
  }
}
</script>
