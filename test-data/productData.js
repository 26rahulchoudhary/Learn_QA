const newProduct = {
  title: 'QA Automation Test Product',
  price: 99.99,
  description: 'Product created for API automation testing',
  category: 'beauty'
};

const updatedProduct = {
  title: 'Updated QA Test Product',
  price: 149.99,
  description: 'Updated product description'
};

const invalidProduct = {
  title: 12345,
  price: 'invalid-price',
  description: true
};

module.exports = {
  newProduct,
  updatedProduct,
  invalidProduct
};