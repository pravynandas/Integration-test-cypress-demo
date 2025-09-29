const { defineConfig } = require('cypress')

module.exports = defineConfig({
  watchForFileChanges: true,
  viewportWidth: 1080,
  viewportHeight: 940,
  pageLoadTimeout: 6000000,
  waitForAnimations: true,
  e2e: {
    // We've imported your old cypress plugins here.
    // You may want to clean this up later by importing these.
    setupNodeEvents(on, config) {
      return require('./cypress/plugins/index.js')(on, config)
    },
    baseUrl: 'https://atlasalm.codecubers.com',
    specPattern: 'cypress/e2e/**/*.{feature,features}',
  },
})
