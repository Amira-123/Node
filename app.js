const express = require('express')
const app = express()
const port = 3000

// app.get('/', (req, res) => {
//   res.send('<h1> hello world</h1>')
// })
app.get('/', (req, res) => {
  res.sendFile('./view/home.html', {root: __dirname})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
