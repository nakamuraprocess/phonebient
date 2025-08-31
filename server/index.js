const express = require('express')
var expressApp = express()
expressApp.use(express.json())
expressApp.use(express.urlencoded({ extended: true }))
expressApp.use('/', express.static(__dirname + '/public'))
var server = expressApp.listen(8080, () => {
  console.log('Node.js is listening to PORT:' + server.address().port)
})