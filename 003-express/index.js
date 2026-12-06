import express from 'express' // is a node framework
import chalk from 'chalk'
import productRoutes from './Routes/productsroutes.js';
import database from '../Db/database.json'
console.log(database)

const app = express ();


//middleware
app.use(express.json()) // this is a express inbult method for reading data

app.use("/products", productRoutes)

// health to check whether the server is running
app.get("/health",(req, res) => {
    res.json({status: "okay"})
})

app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})

//https://Loclhst:3001:/products/add