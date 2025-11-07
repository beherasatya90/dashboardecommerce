import apiClient from "./axios";

// Get all banners
export const getBanners = async () => {
  const response = await apiClient.get("/api/web/v1/banners");
  return response.data;
};

// Get single banner by ID
export const getBannerById = async (id: string) => {
  const response = await apiClient.get(`/api/web/v1/banners/${id}`);
  return response.data;
};

// Create new banner
export const createBanner = async (bannerData: {
  title: string;
  description?: string;
  image: string;
  category?: string;
  link?: string;
}) => {
  const response = await apiClient.post("/api/web/v1/banners", bannerData);
  return response.data;
};

// Update banner
export const updateBanner = async (
  id: string,
  bannerData: {
    title?: string;
    description?: string;
    image?: string;
    category?: string;
    link?: string;
  }
) => {
  const response = await apiClient.put(`/api/web/v1/banners/${id}`, bannerData);
  return response.data;
};

// Delete banner
export const deleteBanner = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/banners/${id}`);
  return response.data;
};

// Upload banner image
export const uploadBannerImage = async (imageFile: File) => {
  const formData = new FormData();
  formData.append("bannerImage", imageFile);

  const response = await apiClient.post(
    "/api/web/v1/files/upload/bannerImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

// Get about us banners
export const getAboutUsBanners = async () => {
  const response = await apiClient.get("/api/web/v1/banners/aboutus");
  return response.data;
};

// Create about us banner
export const createAboutUsBanner = async (bannerData: {
  title: string;
  description?: string;
  image: string;
}) => {
  const response = await apiClient.post(
    "/api/web/v1/banners/aboutus",
    bannerData
  );
  return response.data;
};

// Get contact us banners
export const getContactUsBanners = async () => {
  const response = await apiClient.get("/api/web/v1/banners/contactus");
  return response.data;
};

// Create contact us banner
export const createContactUsBanner = async (bannerData: {
  title: string;
  description?: string;
  image: string;
}) => {
  const response = await apiClient.post(
    "/api/web/v1/banners/contactus",
    bannerData
  );
  return response.data;
};

