// import http from 'node:http'

// const server = http.createServer((req, res) => {
//     res.end("Hello world!")
// })
import { createServer } from 'node:http'
import 'dotenv/config'

const server = createServer((req, res) => {
    res.end("Hello world!")
})


const PORT = process.env.PORT || 5000

server.listen(3000, () => {
    console.log(`Adresse serveur : http://localhost:3000`);
})