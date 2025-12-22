/**
 * Sadra Afzar API Service
 * Direct backend API calls - requires CORS to be enabled on backend
 */

import axios from "axios";
import { API_CONFIG } from "@/config/api.config";
import type {
  ApiResponse,
  ModuleContentResponse,
  CreateModuleRequest,
} from "@/types/api.types";

/**
 * Create axios instance for direct backend calls
 */
const sadraApiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "text/plain",
  },
  withCredentials: false,
});

/**
 * Get content by module name
 * Direct call to: http://192.168.50.65:9079/api/SadraAfzarSite/GetByModuleName/{moduleName}
 * @param moduleName - The name of the module to fetch (Persian/Unicode supported)
 * @returns Promise with the module content
 */
export const getModuleContent = async (
  moduleName: string
): Promise<ApiResponse<ModuleContentResponse>> => {
  // URL encode the module name to handle Persian/Unicode characters
  const encodedModuleName = encodeURIComponent(moduleName);
  const fullUrl = `${API_CONFIG.ENDPOINTS.GET_BY_MODULE}/${encodedModuleName}`;

  console.log("🚀 Calling backend:", `${API_CONFIG.BASE_URL}${fullUrl}`);

  const response =
    await sadraApiClient.get<ApiResponse<ModuleContentResponse>>(fullUrl);
  return response.data;
};

/**
 * Create or update module content
 * Direct call to: http://192.168.50.65:9079/api/SadraAfzarSite
 * @param data - The module data to create/update
 * @returns Promise with the API response
 */
export const createOrUpdateModule = async (
  data: CreateModuleRequest
): Promise<ApiResponse<unknown>> => {
  console.log(
    "🚀 Posting to backend:",
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CREATE_UPDATE}`
  );

  const response = await sadraApiClient.post<ApiResponse<unknown>>(
    API_CONFIG.ENDPOINTS.CREATE_UPDATE,
    data
  );
  return response.data;
};

/**
 * Helper function to parse JSON content from string
 * @param jsonString - The JSON string to parse
 * @returns Parsed object or null if parsing fails
 */
export const parseJsonContent = <T = unknown>(jsonString: string): T | null => {
  try {
    return JSON.parse(jsonString) as T;
  } catch (error) {
    console.error("Error parsing JSON content:", error);
    return null;
  }
};
