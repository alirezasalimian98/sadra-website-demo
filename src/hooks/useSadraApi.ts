/**
 * Custom React Query hooks for Sadra Afzar API
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  UseQueryOptions,
  UseMutationOptions,
  QueryKey,
} from '@tanstack/react-query';
import {
  getModuleContent,
  createOrUpdateModule,
  parseJsonContent,
} from '@/services/api/sadraApi';
import type {
  ApiResponse,
  ModuleContentResponse,
  CreateModuleRequest,
  ApiError,
} from '@/types/api.types';

/**
 * Query keys for React Query cache management
 */
export const SADRA_QUERY_KEYS = {
  module: (moduleName: string) => ['sadra', 'module', moduleName] as const,
  allModules: ['sadra', 'modules'] as const,
} as const;

/**
 * Hook to fetch module content by name
 * @param moduleName - The name of the module to fetch
 * @param options - React Query options
 */
export function useModuleContent<T = unknown>(
  moduleName: string,
  options?: Omit<
    UseQueryOptions<
      ApiResponse<ModuleContentResponse>,
      ApiError,
      T,
      QueryKey
    >,
    'queryKey' | 'queryFn'
  > & {
    parseJson?: boolean; // Option to automatically parse JSON content
  }
) {
  const { parseJson = true, ...queryOptions } = options || {};

  return useQuery({
    queryKey: SADRA_QUERY_KEYS.module(moduleName),
    queryFn: () => getModuleContent(moduleName),
    // Transform the data to parse JSON if needed
    select: (data) => {
      if (parseJson && data.data.jsonContent) {
        const parsed = parseJsonContent<T>(data.data.jsonContent);
        return parsed as T;
      }
      return data.data.jsonContent as T;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    retry: 2,
    ...queryOptions,
  });
}

/**
 * Hook to create or update module content
 * @param options - React Query mutation options
 */
export function useCreateOrUpdateModule(
  options?: UseMutationOptions<
    ApiResponse<unknown>,
    ApiError,
    CreateModuleRequest
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrUpdateModule,
    onSuccess: (data, variables) => {
      // Invalidate the specific module query to refetch updated data
      queryClient.invalidateQueries({
        queryKey: SADRA_QUERY_KEYS.module(variables.modulaName),
      });
      // Invalidate all modules if needed
      queryClient.invalidateQueries({
        queryKey: SADRA_QUERY_KEYS.allModules,
      });
    },
    ...options,
  });
}

/**
 * Helper hook that combines fetching with loading and error states
 * This is a convenience hook for common use cases
 */
export function useSadraModule<T = unknown>(moduleName: string) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isSuccess,
  } = useModuleContent<T>(moduleName, {
    parseJson: true,
  });

  return {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isSuccess,
  };
}

