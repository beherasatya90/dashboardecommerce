import apiClient from "./axios";

// Get all categories
export const getCategories = async () => {
  const response = await apiClient.get("/api/web/v1/categories");
  return response.data;
};

// Get single category by ID
export const getCategoryById = async (id: string) => {
  const response = await apiClient.get(`/api/web/v1/categories/${id}`);
  return response.data;
};

// Create new category
export const createCategory = async (categoryData: {
  name: string;
  categoryImage?: string;
}) => {
  const response = await apiClient.post("/api/web/v1/categories", categoryData);
  return response.data;
};

// Update category
export const updateCategory = async (
  id: string,
  categoryData: {
    name?: string;
    categoryImage?: string;
  }
) => {
  const response = await apiClient.put(
    `/api/web/v1/categories/${id}`,
    categoryData
  );
  return response.data;
};

// Delete category
export const deleteCategory = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/categories/${id}`);
  return response.data;
};

// Upload category image
export const uploadCategoryImage = async (imageFile: File) => {
  const formData = new FormData();
  formData.append("categoryImage", imageFile);

  const response = await apiClient.post(
    "/api/web/v1/files/upload/categoryImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

