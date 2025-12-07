import { useMutation, useQuery } from "@tanstack/react-query";
import api from "../axiosInstance";
import { Endpoint } from "../endpoint";

// MeetUp interface
interface MeetUp {
  _id: string;
  name: string;
  address: string;
  dateTime: string;
  photo?: string;
  type: "general" | "private";
  attendees: string[];
  requests: string[];
  creator: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Hook for MeetUp actions
export const useMeetUp = () => {
  // ✅ Create a new meetup
  const useCreateMeetUp = () => {
    return useMutation<
      ApiResponse<MeetUp>,
      Error,
      Omit<
        MeetUp,
        "_id" | "creator" | "attendees" | "requests" | "createdAt" | "updatedAt"
      >
    >({
      mutationFn: async (meetupData) => {
        const response = await api.post(Endpoint.CREATE_MEETUP, meetupData);
        return response.data;
      },
    });
  };

  // ✅ Get all meetups
  const useAllMeetUps = () => {
    return useQuery<ApiResponse<MeetUp[]>>({
      queryKey: ["all-meetups"],
      queryFn: async () => {
        const response = await api.get(Endpoint.ALL_MEETUP);
        return response.data;
      },
      staleTime: 5 * 60 * 1000, // cache for 5 minutes
      retry: 2, // retry failed requests twice
    });
  };

  //join general meetUp
  const useJoinMeetUp = () => {
    return useMutation<ApiResponse<MeetUp>, Error, { id: string }>({
      mutationFn: async ({ id }) => {
        const response = await api.post(`${Endpoint.JOIN_MEETUP}/${id}`);
        return response.data;
      },
    });
  };

  // Joined meetups
  const useJoinedMeetUps = () => {
    return useQuery<MeetUp[]>({
      queryKey: ["joined-meetups"],
      queryFn: async () => {
        const response = await api.get(Endpoint.JOINED_MEETUP);
        return response.data;
      },
      staleTime: 5 * 60 * 1000,
      retry: 2,
    });
  };
  return { useCreateMeetUp, useAllMeetUps, useJoinMeetUp, useJoinedMeetUps };
};
