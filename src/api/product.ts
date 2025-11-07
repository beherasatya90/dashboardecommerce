import apiClient from "./axios";

// Get all products
export const getProducts = async () => {
  const response = await apiClient.get("/api/web/v1/products");
  return response.data;
};

// Get single product by ID
export const getProductById = async (id: string) => {
  const response = await apiClient.get(`/api/web/v1/products/${id}`);
  return response.data;
};

// Create new product
export const createProduct = async (productData: {
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  label?: string;
  imageUrl?: string;
  brand?: string;
  size?: string[];
  colors?: string[];
  tag?: string[];
}) => {
  const response = await apiClient.post("/api/web/v1/products", productData);
  return response.data;
};

// Update product
export const updateProduct = async (
  id: string,
  productData: {
    name?: string;
    category?: string;
    price?: number;
    originalPrice?: number;
    discountPercentage?: number;
    label?: string;
    imageUrl?: string;
    brand?: string;
    size?: string[];
    colors?: string[];
    tag?: string[];
  }
) => {
  const response = await apiClient.put(
    `/api/web/v1/products/${id}`,
    productData
  );
  return response.data;
};

// Delete product
export const deleteProduct = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/products/${id}`);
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

