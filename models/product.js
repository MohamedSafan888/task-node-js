const fs = require('fs');

const file = './data/data.json';

const getProducts = () => {
  const data = fs.readFileSync(file);
  return JSON.parse(data).products;
};

const saveProducts = (products) => {
  fs.writeFileSync(
    file,
    JSON.stringify({ products }, null, 2)
  );
};

module.exports = {
  getProducts,
  saveProducts
};