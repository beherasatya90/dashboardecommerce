import apiClient from "./axios";

export interface OfferBanner {
  _id: string;
  title?: string;
  text?: string;
  bannerLink?: string;
  textLink?: string;
  textPosition?: string;
  buttonText?: string;
  buttonLink?: string;
  size?: string;
  sequence?: number;
  isActive?: boolean;
  imageUrl: string;
  imageKey?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface OfferBannerPayload {
  title?: string;
  text?: string;
  bannerLink?: string;
  textLink?: string;
  textPosition?: string;
  buttonText?: string;
  buttonLink?: string;
  size?: string;
  sequence?: number;
  isActive?: boolean;
  imageUrl: string;
}

const extractArray = <T>(payload: any): T[] => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (payload?.data && typeof payload.data === "object") {
    return [payload.data as T];
  }
  return [];
};

const extractEntity = <T>(payload: any): T => {
  if (payload?.data) {
    return payload.data as T;
  }
  return payload as T;
};

const extractImageKey = (payload: any): string | null => {
  if (!payload) return null;
  if (typeof payload === "string") return payload;
  if (typeof payload.key === "string") return payload.key;
  if (typeof payload.imageKey === "string") return payload.imageKey;
  if (typeof payload?.data?.key === "string") return payload.data.key;
  if (typeof payload?.data?.imageKey === "string")
    return payload.data.imageKey;
  return null;
};

const uploadWithFallback = async (
  file: File,
  endpoint: string,
  fieldNames: string[]
) => {
  let lastError: unknown = null;

  for (const field of fieldNames) {
    const formData = new FormData();
    formData.append(field, file);

    try {
      return await apiClient.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
};

// Get all offer banners
export const getOfferBanner = async (): Promise<OfferBanner[]> => {
  const response = await apiClient.get("/api/web/v1/offer-banner");
  return extractArray<OfferBanner>(response.data);
};

// Create new offer banner
export const createBanner = async (
  payload: OfferBannerPayload
): Promise<OfferBanner> => {
  const response = await apiClient.post("/api/web/v1/offer-banner", payload);
  return extractEntity<OfferBanner>(response.data);
};

// Update offer banner
export const updateOfferBanner = async (
  id: string,
  payload: Partial<OfferBannerPayload>
): Promise<OfferBanner> => {
  const response = await apiClient.put(
    `/api/web/v1/offer-banner/${id}`,
    payload
  );
  return extractEntity<OfferBanner>(response.data);
};

// Delete offer banner
export const deleteOfferBanner = async (
  id: string
): Promise<{ message?: string }> => {
  const response = await apiClient.delete(`/api/web/v1/offer-banner/${id}`);
  return response.data;
};

// Upload offer banner image
export const uploadOfferBannerImage = async (
  file: File
): Promise<{ key: string; raw: unknown }> => {
  const response = await uploadWithFallback(
    file,
    "/api/web/v1/files/upload/offerBannerImage",
    ["offerBannerImage", "bannerImage", "image", "file"]
  );

  const key = extractImageKey(response.data);

  if (!key) {
    throw new Error("Image key missing from offer banner upload response.");
  }

  return { key, raw: response.data };
};

// CloudFront base URL
export const CLOUDFRONT_URL = process.env.NEXT_PUBLIC_CLOUDFRONT_URL
  ? `${process.env.NEXT_PUBLIC_CLOUDFRONT_URL.replace(/\/?$/, "")}/`
  : "";

