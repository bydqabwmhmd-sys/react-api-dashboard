import type { JsonPlaceholderPost, JsonPlaceholderUser } from '@/types/api.types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';
const TIMEOUT_MS = 15000;

class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new ApiError(`Request failed with status ${response.status}`);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('The request timed out. Please try again.');
    }
    throw new ApiError(
      error instanceof Error ? error.message : 'An unexpected network error occurred.',
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export const apiClient = {
  getUsers(): Promise<JsonPlaceholderUser[]> {
    return request<JsonPlaceholderUser[]>('/users');
  },
  getPosts(): Promise<JsonPlaceholderPost[]> {
    return request<JsonPlaceholderPost[]>('/posts');
  },
};
