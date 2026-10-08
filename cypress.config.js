const {defineConfig} = require("cypress");

module.exports = defineConfig({
  chromeWebSecurity: false,
  redirectionLimit: 1000,
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        log(message) {
          console.log(message)

          return null
        },
      })
    },
  },
});