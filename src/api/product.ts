import apiClient from "./axios";

// Get all products
export const getProducts = async () => {
  const response = await apiClient.get("/api/web/v1/product");
  return response.data;
};

// Get single product by ID
export const getProductById = async (id: string) => {
  const response = await apiClient.get(`/api/web/v1/product/${id}`);
  return response.data;
};

// Get products by category ID
export const getProductsByCategoryId = async (categoryId: string) => {
  const response = await apiClient.get(`/api/web/v1/product/category/${categoryId}`);
  return response.data;
};
// Update product by ID
export const updateProductById = async (
  id: string,
  productData: {
    name?: string;
    price?: string;
    brand?: string;
  }
) => {
  const response = await apiClient.put(
    `/api/web/v1/product/${id}`,
    productData
  );
  return response.data;
};


// Create new product
export const createProduct = async (productData: {
  name: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating?: number;
  reviewCount?: number;
  label?: string;
  imageUrl: string;
  brand?: string;
  size?: string[];
  colors?: string[];
  tag?: 'popular' | 'featured';
}) => {
  const response = await apiClient.post("/api/web/v1/product", productData);
  return response.data;
};

// Update product
export const updateProduct = async (
  id: string,
  productData: {
    name?: string;
    categoryId?: string;
    price?: number;
    originalPrice?: number;
    discountPercentage?: number;
    rating?: number;
    reviewCount?: number;
    label?: string;
    imageUrl?: string;
    brand?: string;
    size?: string[];
    colors?: string[];
    tag?: 'popular' | 'featured';
  }
) => {
  const response = await apiClient.put(
    `/api/web/v1/product/${id}`,
    productData
  );
  return response.data;
};

// Delete product
export const deleteProduct = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/product/${id}`);
  return response.data;
};

// Upload product image
export const uploadProductImage = async (imageFile: File) => {
  const formData = new FormData();
  formData.append("productImage", imageFile);

  const response = await apiClient.post(
    "/api/web/v1/files/upload/productImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

