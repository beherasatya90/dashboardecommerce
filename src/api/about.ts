import apiClient from "./axios";

// Get about data
export const getAbout = async () => {
  const response = await apiClient.get("/api/web/v1/about");
  return response.data;
};

// Create about data
export const createAbout = async (aboutData: {
  bannerImages?: string[];
  textOnBanner?: string;
  whatWeDo?: Array<{
    title?: string;
    description?: string;
    image?: string[];
  }>;
  sections?: Array<{
    heading?: string;
    title?: string;
    place?: string;
    description?: string;
    image?: string[];
  }>;
  createdBy?: string;
  isActive?: boolean;
}) => {
  const response = await apiClient.post("/api/web/v1/about", aboutData);
  return response.data;
};

// Delete about data
export const deleteAbout = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/about/${id}`);
  return response.data;
};

// Upload about image
export const uploadAboutImage = async (imageFile: File) => {
  const formData = new FormData();
  formData.append("aboutImage", imageFile);

  const response = await apiClient.post(
    "/api/web/v1/files/upload/aboutImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

