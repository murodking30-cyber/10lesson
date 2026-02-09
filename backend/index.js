const express = require("express");
require("dotenv").config();
const cors = require("cors");

const productRouter = require("./router/fastfood.routes");
const authRouter = require("./router/auth.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routers
app.use("/api/products", productRouter);
app.use("/api/auth", authRouter);

// Server start
app.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:3000/get_all_product`);
});
