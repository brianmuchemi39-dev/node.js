import express from 'express' // is a node framework
import chalk from 'chalk'

const app = express ();


//middleware
app.use(express.json()) // this is an express inbult method for reading data

//mock database of products

const products = [
    {id: 1, product_name: "A", price: 65, category:"food"},
    {id: 2, product_name: "B", price:100, category: "fashion"},
    {id: 3, product_name: "c", price:300, category: "food"},
    {id: 4, product_name: "d", price:500, category: "home"},

]
//endpoint
// health to check whether the server is running
app.get("/health",(req, res) => {
    res.json({status: "okay"})
})

// return all the products
app.get("/all", (req, res) => {
    res.json(products)
})

//get one product by id
app.get("/products/:id", (req, res) => {
    const {id} = req.params

    const product = products.find((p) => p.id === Number(id))
    if(!product){
        return res.status(404).json({error: "product not found"})

    }
  res.json(product)
    
})

//filter products by category

app.get("/products", (req, res) => {
const { category} = req.query;

const fillteredProducts = products.filter((p) => p.category === category)
if(fillteredProducts.length === 0){
    return res.sendStatus(404).json({error:"no products in this category"})
}
res.json(fillteredProducts)
})
// CRUD
/**
 * C => CREATE
 * R => READ(FECTING)
 * U => UPDATE
 * D => DELETE
 */
// post end =>add a product to json
app.post("/add-product", (req, res) =>{
    //product name,price  , category 
  
    const {product_name, price ,category} = req.body
 // input validation
 if(!product_name || !price || !category)
    return res.status(400).json({error: "All field are required"})
   const newProduct = {
    id: products.length + 1,
    product_name,
    price,
    category
}
    console.log(newProduct);
        products.push(newProduct)
    

    res.status(201).json(products)
   


})


//update endpointv => to update a product
app.put("/products/:id", (req, res) => {
    const{ id } = req.params
    const product = products.find((p) => p.id === Number(id))
    const { product_name } = req.body

    product.product_name = product_name;

    res.json(products)
    })
    // delete endpoint
    app.delete("/delete/:id", (req, res) => {
        const { id } = req.params
        const product = products.findIndex((p) => p.id === Number (id))

    const deleteProduct = products.slice(productIndex, 1)

    res.status(200).json({"message:": "product deleted successfully"})
 
})

// 
app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})

