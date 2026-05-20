const path = require('path');

module.exports = {
  lintOnSave: false,
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './')
      }
    },
    entry: './pet_entry.js'
  },
  devServer: {
    port: 8080,
    historyApiFallback: true,
    allowedHosts: 'all',
  }
};
