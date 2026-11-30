const {defineConfig} = require("cypress");

process.loadEnvFile()

module.exports = defineConfig({
  numTestsKeptInMemory: 0,
  redirectionLimit: 1000,
  experimentalMemoryManagement: true,
  e2e: {
    setupNodeEvents(on, config) {
      config.env.USERNAME = process.env.CYPRESS_USERNAME
      config.env.PASSWORD = process.env.CYPRESS_PASSWORD
      config.env.PHONE_NUMBER = process.env.CYPRESS_PHONE_NUMBER

      return config
    },
  },
});