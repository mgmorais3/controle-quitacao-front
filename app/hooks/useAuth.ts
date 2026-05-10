"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { LoginCredentials } from "@/lib/auth/types";
import { fetchCurrentUser, login as loginUser } from "@/lib/services/authService";

const fetchUser = async () => {
  const response = await fetchCurrentUser();
  return response;
};

export function useUser() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  return {
    user: data?.user ?? null,
    isLoading,
    error,
  };
}

export function useLogin() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      return loginUser(credentials);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });

  return {
    login: mutation.mutateAsync,
    data: mutation.data,
    error: mutation.error,
    isLoggingIn: mutation.isPending,
  };
}
