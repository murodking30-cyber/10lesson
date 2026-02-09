const { v4 } = require("uuid");
const { read_file, write_file } = require("../api/file-system");

// Get all products
const getAllProducts = (req, res) => {
  try {
    const products = read_file("fastfood.json");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get one product by id
const getOneProduct = (req, res) => {
  try {
    const { id } = req.params;
    const products = read_file("fastfood.json");

    const product = products.find(item => item.id === id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new product
const addProduct = (req, res) => {
  try {
    const { ilm, kunlikish, sport } = req.body;
    if (!ilm || !kunlikish || !sport) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const products = read_file("fastfood.json");

    const newProduct = {
      id: v4(),
      image: "image/one.jpg",
      ilm,
      kunlikish,
      sport
    };

    products.push(newProduct);
    write_file("fastfood.json", products);

    res.status(201).json({ message: "Product added", product: newProduct });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product
const updateProduct = (req, res) => {
  try {
    const { id } = req.params;
    const { ilm, kunlikish, sport } = req.body;

    const products = read_file("fastfood.json");
    const index = products.findIndex(item => item.id === id);

    if (index === -1) return res.status(404).json({ message: "Product not found" });

    products[index] = {
      ...products[index],
      ilm: ilm || products[index].ilm,
      kunlikish: kunlikish || products[index].kunlikish,
      sport: sport || products[index].sport
    };

    write_file("fastfood.json", products);
    res.status(200).json({ message: "Product updated", product: products[index] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
const deleteProduct = (req, res) => {
  try {
    const { id } = req.params;
    let products = read_file("fastfood.json");

    const product = products.find(item => item.id === id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    products = products.filter(item => item.id !== id);
    write_file("fastfood.json", products);

    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getOneProduct,
  addProduct,
  updateProduct,
  deleteProduct
};
