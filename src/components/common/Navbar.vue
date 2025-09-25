<template>
  <nav class="text-black shadow-lg">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <h1 class="text-xl font-bold">TechStore</h1>
        </div>
        
        <!-- Navigation Links -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-4">
            <router-link 
              to="/" 
              class="px-3 py-2 rounded-md text-sm font-medium "
            >
              Inicio
            </router-link>
            <router-link 
              to="/products" 
              class="px-3 py-2 rounded-md text-sm font-medium "
            >
              Productos
            </router-link>
            <router-link 
              to="/about" 
              class="px-3 py-2 rounded-md text-sm font-medium "
            >
              Acerca de
            </router-link>
          </div>
        </div>
        
        <!-- Search Bar -->
        <div class="hidden md:block flex-1 max-w-xs mx-4">
          <div class="relative">
            <input 
              type="text" 
              placeholder="Buscar productos..." 
              class="w-full text-white bg-red-50 border-none rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:bg-blue-800"
            />
            <button class="absolute right-2 top-1/2 transform -translate-y-1/2 ">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </div>
        </div>
        
        <!-- User Actions -->
        <div class="flex items-center space-x-4">
          <button class="px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </button>
          <button class="px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5-5M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z"/>
            </svg>
          </button>
        </div>
        
        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button class="bg-blue-700 inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavbarComponent',
}
</script>