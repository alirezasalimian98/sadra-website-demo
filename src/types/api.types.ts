/**
 * API Types for Sadra Afzar Backend
 */

/**
 * Base API Response structure
 */
export interface ApiResponse<T = unknown> {
  data: T;
  message: string;
  isSuccss: boolean; // Note: keeping the typo as it comes from backend
}

/**
 * Response structure for GetByModuleName endpoint
 */
export interface ModuleContentResponse {
  jsonContent: string;
}

/**
 * Request body for POST endpoint
 */
export interface CreateModuleRequest {
  modulaName: string; // Note: keeping the typo as it comes from backend
  jsonContent: string;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

/**
 * Parsed JSON content (generic type - adjust based on actual content structure)
 */
export type ParsedModuleContent<T = unknown> = T;

/**
 * Error response structure
 */
export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}

