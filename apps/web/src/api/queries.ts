import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from './client';

// Auth
export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials: any) => {
      const { data } = await apiClient.post('/auth/login', credentials);
      return data;
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async (userData: any) => {
      const { data } = await apiClient.post('/auth/register', userData);
      return data;
    },
  });
};

// Interviews
export const useInterviews = () => {
  return useQuery({
    queryKey: ['interviews'],
    queryFn: async () => {
      const { data } = await apiClient.get('/interviews');
      return data;
    },
  });
};

export const useCreateInterview = () => {
  return useMutation({
    mutationFn: async (interviewData: any) => {
      const { data } = await apiClient.post('/interviews/start', interviewData);
      return data;
    },
  });
};

export const useInterviewDetails = (id: string) => {
  return useQuery({
    queryKey: ['interview', id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/interviews/${id}`);
      return data;
    },
    enabled: !!id,
  });
};
