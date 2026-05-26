const express = require('express')
const app = express()
const Puerto = 3001

app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente')
})

app.listen(Puerto, () => {
  console.log('Servidor ejecutándose en puerto', + Puerto);
  console.log("Puedes abrir http://localhost:" + Puerto+ " en el navegador.")
})