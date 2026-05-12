const express = require('express')
const exphbs = require('express-handlebars')
const routes = require('./routes')
const rateLimiter = require('./middlewares/rateLimiter') // linha nova

const app = express()

app.engine('handlebars', exphbs.engine({ defaultLayout: 'main' }))
app.set('view engine', 'handlebars')
app.set('views', './views')

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use(rateLimiter(30, 60000)) // linha nova — 30 req por minuto por IP

app.use(express.static('Public'))

app.use('/', routes)

app.listen(3000, () => {
    console.log(`Servidor rodando http://localhost:3000`)
})