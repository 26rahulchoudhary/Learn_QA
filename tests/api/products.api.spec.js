const { ProductsAPI } = require('../../utils/productsApi');

const {
  newProduct,
  updatedProduct,
  invalidProduct
} = require('../../test-data/productData');

const {
  ProductSchema,
  ProductsResponseSchema
} = require('../../utils/productSchema');

const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://dummyjson.com';

test.describe('Products API Tests', () => {

  test('TC_API_001 - Verify GET all products', async ({ request }) => {
    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.getAllProducts();
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.products).toBeDefined();
    expect(responseBody.products.length).toBeGreaterThan(0);
    expect(responseBody.total).toBeGreaterThan(0);
  });

  test('TC_API_002 - Verify GET single product', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.getProduct(1);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBeDefined();
    expect(responseBody.price).toBeGreaterThan(0);
  });

  test('TC_API_003 - Verify non-existent product', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.getProduct(99999);

    expect(response.status()).toBe(404);
  });

  test('TC_API_004 - Search products by keyword', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.searchProducts('phone');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.products).toBeDefined();
    expect(responseBody.products.length).toBeGreaterThan(0);
  });

  
 test('TC_API_005 - Verify product search results', async ({ request }) => {
const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.searchProducts('phone');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.products).toBeDefined();
  expect(responseBody.products.length).toBeGreaterThan(0);

  for (const product of responseBody.products) {
    expect(product.id).toBeGreaterThan(0);
    expect(product.title).toBeTruthy();
    expect(product.price).toBeGreaterThan(0);
    expect(product.category).toBeTruthy();
  }
});

  test('TC_API_006 - Add a new product using POST', async ({ request }) => {
    const productsAPI = new ProductsAPI(request);
    const newProduct = {
      title: 'QA Automation Test Product',
      price: 99.99,
      description: 'Product created for API automation testing',
      category: 'beauty'
    };

    const response = await productsAPI.addProduct(newProduct);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.id).toBeDefined();
    expect(responseBody.title).toBe(newProduct.title);
    expect(responseBody.price).toBe(newProduct.price);
    expect(responseBody.description).toBe(newProduct.description);
    expect(responseBody.category).toBe(newProduct.category);
  });

  test('TC_API_007 - Update an existing product using PUT', async ({ request }) => {
    const updatedProduct = {
      title: 'Updated QA Test Product',
      price: 149.99,
      description: 'Updated product description'
    };

    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.updateProduct(1, updatedProduct);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe(updatedProduct.title);
    expect(responseBody.price).toBe(updatedProduct.price);
    expect(responseBody.description).toBe(updatedProduct.description);
  });

  test('TC_API_008 - Delete an existing product using DELETE', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.deleteProduct(1);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.isDeleted).toBe(true);
    expect(responseBody.deletedOn).toBeDefined();
  });

  test('TC_API_009 - Validate product response structure', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.getProduct(1);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('description');
    expect(responseBody).toHaveProperty('price');
    expect(responseBody).toHaveProperty('category');
    expect(responseBody).toHaveProperty('thumbnail');

    expect(typeof responseBody.id).toBe('number');
    expect(typeof responseBody.title).toBe('string');
    expect(typeof responseBody.price).toBe('number');
    expect(typeof responseBody.category).toBe('string');
  });

  test('TC_API_010 - Validate all products have required fields', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.getAllProducts();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    for (const product of responseBody.products) {
      expect(product.id).toBeGreaterThan(0);
      expect(product.title).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.category).toBeTruthy();
      expect(product.thumbnail).toBeTruthy();
    }
  });

  test('TC_API_011 - Search products with an empty keyword', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.searchProducts('');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.products).toBeDefined();
    expect(Array.isArray(responseBody.products)).toBe(true);
  });

  test('TC_API_012 - Search products with a non-existent keyword', async ({ request }) => {
    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.searchProducts('xyznonexistent123');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.products).toBeDefined();
    expect(responseBody.products.length).toBe(0);
  });

  test('TC_API_013 - Get product using an invalid ID', async ({ request }) => {
    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.getProduct('abc');

    expect(response.status()).toBe(404);
  });

  test('TC_API_014 - Add product with an empty payload', async ({ request }) => {
    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.addProduct({});

    const responseBody = await response.json();

    expect([200, 201, 400]).toContain(response.status());
    expect(responseBody).toBeDefined();
  });

  test('TC_API_015 - Add product with invalid data types', async ({ request }) => {
    const invalidProduct = {
      title: 12345,
      price: 'invalid-price',
      description: true
    };

    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.addProduct(invalidProduct);

    const responseBody = await response.json();

    expect([200, 201, 400]).toContain(response.status());
    expect(responseBody).toBeDefined();
  });

  test('TC_API_016 - Update product using an invalid ID', async ({ request }) => {
    const updatedProduct = {
      title: 'Invalid Product Update',
      price: 100
    };

    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.updateProduct('99999', updatedProduct);

    const responseBody = await response.json();

    expect([200, 404]).toContain(response.status());
    expect(responseBody).toBeDefined();
  });

  test('TC_API_017 - Delete product using an invalid ID', async ({ request }) => {
    const productsAPI = new ProductsAPI(request);
    const response = await productsAPI.deleteProduct('99999');

    const responseBody = await response.json();

    expect([200, 404]).toContain(response.status());
    expect(responseBody).toBeDefined();
  });

test('TC_API_018 - Verify products API response time', async ({ request }) => {
  const startTime = Date.now();
  const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getAllProducts();

  const endTime = Date.now();

  const responseTime = endTime - startTime;

  expect(response.status()).toBe(200);
  expect(responseTime).toBeLessThan(2000);

  console.log(`API Response Time: ${responseTime} ms`);
});

test('TC_API_019 - Verify response Content-Type header', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getAllProducts();

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
});

test('TC_API_020 - Verify response headers', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getProduct('1');

  const headers = response.headers();

  expect(response.status()).toBe(200);
  expect(headers['content-type']).toContain('application/json');
  expect(headers['content-length']).toBeDefined();
});

test('TC_API_021 - Validate single product schema', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getProduct('1');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(() => ProductSchema.parse(responseBody)).not.toThrow();
});

test('TC_API_022 - Validate all products response schema', async ({ request }) => {
     const productsAPI = new ProductsAPI(request);
  const response = await productsAPI.getAllProducts();

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(() => ProductsResponseSchema.parse(responseBody)).not.toThrow();
});


});
