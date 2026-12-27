import axios from "axios";

import type {
  ApiErrorResponse,
  ApiValidationError,
} from "../types/ticket.types";

export const getApiError = (
  error: unknown,
): {
  message: string;
  errors: ApiValidationError[];
} => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return {
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",

      errors: error.response?.data?.errors || [],
    };
  }

  return {
    message:
      error instanceof Error ? error.message : "An unexpected error occurred",

    errors: [],
  };
};
