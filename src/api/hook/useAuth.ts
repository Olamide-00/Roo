import { useMutation } from "@tanstack/react-query";
import api from "../axiosInstance";
import { Endpoint } from "../endpoint";

export const useAuth = () => {
  // register mutation
  const register = useMutation({
    mutationFn: async (data: {
      userName: string;
      email: string;
      password: string;
      gender: string;
      location?: any;
    }) => {
      const res = await api.post(Endpoint.REGISTER, data);
      return res.data;
    },
  });

  // login mutation
  const login = useMutation({
    mutationFn: async (data: { userName: string; password: string }) => {
      const res = await api.post(Endpoint.LOGIN, data);
      return res.data;
    },
  });

  // update user mutation
  const updateUser = useMutation({
    mutationFn: async (data: {
      userName?: string;
      gender?: string;
      location?: string;
      status?: string;
      bio?: string;
      interests?: string[];
      photos?: string[];
      avatar?: string;
    }) => {
      const res = await api.put(Endpoint.UPDATE_USER, data);
      return res.data;
    },
  });

  return { register, login, updateUser };
};
