
import express from "express";
import chalk from "chalk";
import productRoutes from "./Routes/productsroutes.js";
import database from "../Db/database.json" with { type: "json" };
import userRoutes from "./Routes/user.routes.js"

import categoryRoutes from "./Routes/category.routes.js";

console.log(database);

const app = express();

// Middleware
app.use(express.json());

// Product routes
app.use("/products", productRoutes);

app.use("/users", userRoutes)

app.use("/categories", categoryRoutes);
// Health check
app.get("/health", (req, res) => {
    res.json({ status: "okay" });
});

// Start server
app.listen(3001, () => {
    console.log(
        chalk.green("Server is running on http://localhost:3001")
    );
});


