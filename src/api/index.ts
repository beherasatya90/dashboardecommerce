// Export all API functions from a single entry point
export * from "./category";
export * from "./product";
export * from "./banner";
export * from "./about";
//export * from "./offerbanner";
export * from "./partner";
export { default as apiClient } from "./axios";

// Export config variables for easy access
export { BASE_URL, CLOUDFRONT_URL } from "@/config/config";

// Import CLOUDFRONT_URL for helper function
import { CLOUDFRONT_URL } from "@/config/config";

// Helper function to get full image URL using CloudFront
export const getImageUrl = (imageKey: string): string => {
  if (!imageKey) return "";
  if (imageKey.startsWith("http")) return imageKey;
  return `${CLOUDFRONT_URL}/${imageKey}`;
};

