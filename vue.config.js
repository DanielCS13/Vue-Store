const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,

  // Configuración del servidor de desarrollo
  devServer: {
    port: 3000,
    host: 'localhost',
    open: true
  },

  // Configuración de build
  configureWebpack: {
    optimization: {
      splitChunks: {
        chunks: 'all'
      }
    }
  },

  // Configuración de PWA (opcional)
  pwa: {
    name: 'AppStore',
    themeColor: '#667eea',
    msTileColor: '#667eea'
  }
})
