const Product = require('../models/product');

// GET /products
const getProducts = (req, res) => {
  const products = Product.getProducts();
  res.json(products);
};

// GET /products/:id
const getProduct = (req, res) => {
  const products = Product.getProducts();

  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  res.json(product);
};

// POST /products
const createProduct = (req, res) => {
  const products = Product.getProducts();

  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };

  products.push(newProduct);
  Product.saveProducts(products);

  res.status(201).json(newProduct);
};

// PUT /products/:id
const updateProduct = (req, res) => {
  const products = Product.getProducts();

  const index = products.findIndex(
    p => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  products[index] = {
    id: Number(req.params.id),
    name: req.body.name,
    price: req.body.price
  };

  Product.saveProducts(products);

  res.json(products[index]);
};

// DELETE /products/:id
const deleteProduct = (req, res) => {
  const products = Product.getProducts();

  const index = products.findIndex(
    p => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  const deletedProduct = products.splice(index, 1);

  Product.saveProducts(products);

  res.json({
    message: 'Product deleted successfully',
    product: deletedProduct[0]
  });
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};