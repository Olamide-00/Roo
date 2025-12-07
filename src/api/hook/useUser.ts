import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../axiosInstance";
import { Endpoint } from "../endpoint";
import { useAuthActions, useUserData } from "../../store/useData.store";

// User interface based on your API structure
interface User {
  id: string;
  userName: string;
  email: string;
  gender: string;
  location?: any;
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

//store data
export const useUser = () => {
  const queryClient = useQueryClient();

  // Fetch all users
  const useAllUsers = (userId: string) => {
    return useQuery<ApiResponse<User[]>>({
      queryKey: ["all-users", userId],
      queryFn: async () => {
        const response = await api.get(`${Endpoint.ALL_USER}/${userId}`);
        return response.data;
      },
      enabled: !!userId,
      staleTime: 5 * 60 * 1000,
      retry: 2,
    });
  };

  // Fetch single user by ID
  const useSingleUser = (userId: string) => {
    return useQuery<ApiResponse<User>>({
      queryKey: ["single-user", userId],
      queryFn: async () => {
        const response = await api.get(`${Endpoint.SINGLE_USER}/${userId}`);
        return response.data;
      },
      enabled: !!userId,
      staleTime: 5 * 60 * 1000,
      retry: 2,
    });
  };

  // Add favorite (POST)
  const useAddFav = () => {
    return useMutation({
      mutationFn: async (favoriteUserId: string) => {
        const response = await api.post(
          Endpoint.ADD_FAV.replace(":favoriteUserId", favoriteUserId),
        );
        return response.data as ApiResponse<User>;
      },
      onSuccess: () => {
        // Invalidate and refetch the favorites query
        queryClient.invalidateQueries({ queryKey: ["favorites"] });
      },
    });
  };

  // Remove favorite (DELETE)
  const useRemoveFav = () => {
    return useMutation({
      mutationFn: async (favoriteUserId: string) => {
        const response = await api.delete(
          Endpoint.REMOVE_FAV.replace(":favoriteUserId", favoriteUserId),
        );
        return response.data as ApiResponse<User>;
      },
      onSuccess: () => {
        // Invalidate and refetch the favorites query
        queryClient.invalidateQueries({ queryKey: ["favorites"] });
      },
    });
  };

  // get fav
  const useFav = () => {
    return useQuery<ApiResponse<User[]>>({
      queryKey: ["favorites"],
      queryFn: async () => {
        const response = await api.get(Endpoint.GET_FAV);

        // Transform the backend data to match frontend expectations
        const transformedData = response.data.data.map((user: any) => ({
          ...user,
          id: user._id, // Add id field from _id
          userName: user.userName || "Unknown User",
          photos: user.photos || [],
          interests: user.interests || [],
          isFavourite: true, // Since these are favorites
        }));

        return {
          ...response.data,
          data: transformedData,
        };
      },
      staleTime: 5 * 60 * 1000,
      retry: 2,
    });
  };

  // Get new Stream token
  const useStream = () => {
    const { setStreamToken } = useAuthActions();
    const user = useUserData();

    return useMutation({
      mutationFn: async () => {
        if (!user?.id || !user?.userName) {
          throw new Error("User ID or userName missing");
        }

        const response = await api.post(Endpoint.TOKEN, {
          userId: user.id,
          userName: user.userName,
        });

        return response.data;
      },
      onSuccess: (data) => {
        if (data?.streamToken) {
          setStreamToken(data.streamToken);
        }
      },
    });
  };

  return {
    useAllUsers,
    useSingleUser,
    useAddFav,
    useRemoveFav,
    useFav,
    useStream,
  };
};
