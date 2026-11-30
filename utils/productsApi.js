const BASE_URL = process.env.API_BASE_URL;

if (!BASE_URL) {
  throw new Error('API_BASE_URL is not configured in .env');
}

class ProductsAPI {
  constructor(request) {
    this.request = request;
  }

  async getAllProducts() {
    return this.request.get(`${BASE_URL}/products`);
  }

  async getProduct(id) {
    return this.request.get(`${BASE_URL}/products/${id}`);
  }

  async searchProducts(keyword) {
    return this.request.get(
      `${BASE_URL}/products/search?q=${encodeURIComponent(keyword)}`
    );
  }

  async addProduct(data) {
    return this.request.post(`${BASE_URL}/products/add`, {
      data
    });
  }

  async updateProduct(id, data) {
    return this.request.put(`${BASE_URL}/products/${id}`, {
      data
    });
  }

  async deleteProduct(id) {
    return this.request.delete(`${BASE_URL}/products/${id}`);
  }
}

module.exports = { ProductsAPI };