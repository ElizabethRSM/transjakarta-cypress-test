const { defineConfig } = require('cypress')
const fs = require('fs')
const csv = require('csv-parser')

function readCSV(filePath) {
  return new Promise((resolve) => {
    const results = []
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
  })
}

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {

      on('task', {
        readCSV(filePath) {
          return readCSV(filePath)
        }
      })

    },
  },
})