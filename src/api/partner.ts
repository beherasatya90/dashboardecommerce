import apiClient from "./axios";

// ✅ Get all partners
export const getPartners = async () => {
  const response = await apiClient.get("/api/web/v1/partners");
  return response.data;
};

// ✅ Create a new partner
export const createPartner = async (partnerData: {
  title: string;
  description?: string;
  sequence: number;
  image: string;
  
}) => {
  const response = await apiClient.post("/api/web/v1/partners", partnerData);
  return response.data;
};

// ✅ Update a partner
export const updatePartner = async (
  id: string,
  partnerData: {
    title?: string;
    description?: string;
    sequence?: number;
    image?: string;
    
  }
) => {
  const response = await apiClient.put(`/api/web/v1/partners/${id}`, partnerData);
  return response.data;
};

// ✅ Delete a partner
export const deletePartner = async (id: string) => {
  const response = await apiClient.delete(`/api/web/v1/partners/${id}`);
  return response.data;
};

// ✅ Upload partner image (returns image key)
export const uploadPartnerImage = async (imageFile: File) => {
  const formData = new FormData();
  formData.append("partnerImage", imageFile);

  const response = await apiClient.post(
    "/api/web/v1/files/upload/partnerImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};
