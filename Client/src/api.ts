import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { ApiResponse, ApiRoutes, UserInput, UserOutput } from './types';

export const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001'
});

export async function getUsers(): Promise<UserOutput[]> {
  const response: AxiosResponse<ApiResponse<UserOutput[]>> =
    await api.get(ApiRoutes.users);
  return response.data.data;
}

export async function getUser(id: string): Promise<UserOutput> {
  const response: AxiosResponse<ApiResponse<UserOutput | null>> =
    await api.get(`/getUser/${id}`);

  if (response.data.data === null) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}

export async function createUser(input: UserInput): Promise<UserOutput> {
  const response: AxiosResponse<ApiResponse<UserOutput>> =
    await api.post('/createUser', input);
  return response.data.data;
}

export async function updateUser(id: string, input: UserInput): Promise<UserOutput> {
  const response: AxiosResponse<ApiResponse<UserOutput | null>> =
    await api.put(`/updateUser/${id}`, input);

  if (response.data.data === null) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}

export async function deleteUser(id: string): Promise<UserOutput> {
  const response: AxiosResponse<ApiResponse<UserOutput | null>> =
    await api.delete(`/deleteUser/${id}`);

  if (response.data.data === null) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
