const BASE_URL = '/api';

// Hàm lấy danh sách sản phẩm
export const getProducts = async (skip = 0, limit = 30) => {
  try {
    const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return await res.json();
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};

// Hàm lấy chi tiết 1 sản phẩm
export const getProductById = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return await res.json();
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};