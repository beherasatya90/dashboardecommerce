import apiClient from "./axios";

// Get all banners
export const getBanners = async () => {
  const response = await apiClient.get("/api/web/v1/banner/all");
  return response.data;
};

// Create new banner
export const createBanner = async (bannerData: {
  title: string;
  imageUrl: string;
  bannerLink?: string;
  text?: string;
  textLink?: string;
  textPosition?: string;
  isActive?: boolean;
}) => {
  const response = await apiClient.post("/api/web/v1/banner/", bannerData);
  return response.data;
};

// Delete banner
export const deleteBanner = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/banner/${id}`);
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
