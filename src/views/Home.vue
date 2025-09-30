<template>
    <div class="w-full flex flex-col justify-center items-center">
        <main class="bg-red-100 w-full mx-auto h-96 rounded-lg flex flex-col items-center justify-center space-y-6 text-center p-6">
            <div class="max-w-[40rem] flex flex-col space-y-6">
                <h1 class="text-4xl font-semibold">Descubre productos que transforman tu estilo de vida</h1>
                <p class="text-lg">Curada selección de productos únicos diseñados para elevar tu experiencia diaria con calidad excepcional.</p>
            </div>
            <div class="space-x-4">
                <router-link 
                to="/products" 
                class="px-3 py-2 rounded-md text-sm font-medium bg-black text-white space-x-4"
                >
                    <span>Explorar productos</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </router-link>
                <router-link 
                to="/about" 
                class="px-3 py-2 rounded-md text-sm font-medium border border-white"
                >
                    <span>Ver colecciones</span>
                </router-link>
            </div>
        </main>

        <FeaturedProducts :information="true" />
    </div>
</template>

<script>
import FeaturedProducts from '../components/products/FeaturedProducts.vue'

export default {
  name: 'HomeComponent',
  meta: {
    title: 'Home - AppStore',
    metaTags: [
      {
        name: 'description',
        content: 'The home page of the AppStore.'
      },
      {
        property: 'og:description',
        content: 'The home page of the AppStore.'
      }
    ]
  },
  components: {
    FeaturedProducts
  }
}
</script>

<style>

</style>