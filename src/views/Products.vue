<template>
  <div class="w-full flex flex-col justify-center items-center">
    <main
      class="w-full mx-auto rounded-lg flex flex-col items-start  space-y-6 text-center p-6 border-b"
    >
      <div class="mx-auto container flex flex-col items-start">
        <h1 class="text-3xl font-semibold">
          Productos
        </h1>
        <p class="text-md">
          Descubre nuestra colección de productos
        </p>
    </div>
    </main>
    <FeaturedProducts />
  </div>
</template>

<script>
import FeaturedProducts from '@/components/products/FeaturedProducts.vue'

export default {
  components: {
    FeaturedProducts
  },
  name: 'ProductsComponent',
}
</script>

<style>

</style>