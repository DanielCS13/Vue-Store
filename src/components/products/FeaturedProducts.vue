<template>
  <div class="container mx-auto py-10">
    <div class="flex flex-col justify-center items-center space-y-4">
        <div class="max-w-[20rem]">
            <h2 class="text-2xl font-semibold">Productos Destacados</h2>
            <p class="text-center">
                Selección cuidadosa de nuestros productos más populares y nuevos lanzamientos
            </p>
        </div>

      <div v-if="isLoading" class="text-gray-500">Cargando...</div>
      <div v-else-if="fetchError" class="text-red-500">{{ fetchError }}</div>
      <ul v-else class="grid grid-cols-3 gap-4">
        <li
            v-for="product in products"
            :key="product.id"
            class="p-3 bg-white rounded flex flex-col hover:shadow-xl transition duration-200"
        >
            <img :src="product.images[0]" :alt="product.title" class="bg-stone-100 mb-2">
            <span class="text-gray-400 text-sm">{{ product.category[0].toUpperCase() + product.category.slice(1) }}</span>
            <span class="font-semibold">{{ product.title }}</span>
            <span class="font-semibold text-lg mt-2">$ {{ product.price }}</span>
        </li>
        </ul>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
export default {
    name: "FeaturedProducts",
    data: function () {
        return {
            products: [],
            isLoading: false,
            fetchError: null
        }
    },
    async created() {
        try {
            const response = await axios.get("https://dummyjson.com/products?limit=6")
            this.products = response.data.products
        } catch (error) {
            this.fetchError = "Error obteniendo productos"
            console.error(error)
        } finally {
            this.isLoading = false;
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
