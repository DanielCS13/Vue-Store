<template>
  <div id="app" class="min-h-screen flex flex-col">
    <NavbarComponent />
    <div class="flex-grow w-full">
      <router-view />
    </div>
    <FooterComponent />
  </div>
</template>

<script>
export default {
  name: "App"
};
</script>

<style>
</style>
