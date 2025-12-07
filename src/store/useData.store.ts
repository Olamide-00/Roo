import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import * as SecureStore from "expo-secure-store";

interface UserData {
  id: string;
  userName: string;
  email: string;
  avatar: string;
  gender: string;
  location: string;
  status: string;
  bio: string;
  interests: string[];
  photos: string[];
  age?: number; // Optional since it might not be set initially
  role: string; // Added from backend
}

interface AppState {
  // Authentication state
  isAuthenticated: boolean;
  isOnboarded: boolean;

  // Tokens
  token: string | null; // persist (backend auth token)
  streamToken: string | null; // persist (chat/video token)

  // Stream metadata (from backend)
  streamRole: string | null; // Added: 'user' or 'admin'
  streamPermissions: Record<string, any> | null; // Added: permissions object

  // User data
  userData: UserData | null; // persist

  // Actions grouped here
  actions: {
    setIsAuthenticated: (value: boolean) => void;
    setIsOnboarded: (value: boolean) => void;
    setUserData: (data: {
      user: UserData;
      token: string;
      streamToken?: string;
      streamRole?: string;
      streamPermissions?: Record<string, any>;
    }) => void;
    setUserDataPartial: (data: Partial<UserData>) => void;
    setStreamToken: (token: string | null) => void;
    resetState: () => void;
  };
}

// Custom storage adapter for SecureStore
const secureStorage = {
  getItem: async (name: string) => {
    try {
      const value = await SecureStore.getItemAsync(name);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error("Error getting item from SecureStore:", error);
      return null;
    }
  },
  setItem: async (name: string, value: any) => {
    try {
      await SecureStore.setItemAsync(name, JSON.stringify(value));
    } catch (error) {
      console.error("Error setting item in SecureStore:", error);
    }
  },
  removeItem: async (name: string) => {
    try {
      await SecureStore.deleteItemAsync(name);
    } catch (error) {
      console.error("Error removing item from SecureStore:", error);
    }
  },
};

export const useDataStore = create<AppState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      isOnboarded: false,
      token: null,
      streamToken: null,
      streamRole: null,
      streamPermissions: null,
      userData: null,

      actions: {
        setIsAuthenticated: (value: boolean) => set({ isAuthenticated: value }),

        setIsOnboarded: (value: boolean) => set({ isOnboarded: value }),

        setUserData: ({ user, token, streamToken, streamRole, streamPermissions }) =>
          set({
            userData: user,
            token,
            streamToken: streamToken ?? null,
            streamRole: streamRole ?? null,
            streamPermissions: streamPermissions ?? null,
            isAuthenticated: true,
          }),

        setUserDataPartial: (data: Partial<UserData>) =>
          set((state) => ({
            userData: state.userData
              ? { ...state.userData, ...data }
              : (data as UserData),
          })),

        setStreamToken: (streamToken) => set({ streamToken }),

        resetState: () =>
          set({
            isAuthenticated: false,
            isOnboarded: false,
            token: null,
            streamToken: null,
            streamRole: null,
            streamPermissions: null,
            userData: null,
          }),
      },
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        isOnboarded: state.isOnboarded,
        token: state.token,
        streamToken: state.streamToken,
        streamRole: state.streamRole,
        streamPermissions: state.streamPermissions,
        userData: state.userData,
      }),
    }
  )
);

// Convenience hooks
export const useIsAuthenticated = () =>
  useDataStore((state) => state.isAuthenticated);
export const useIsOnboarded = () =>
  useDataStore((state) => state.isOnboarded);
export const useAuthActions = () =>
  useDataStore((state) => state.actions);
export const useUserData = () =>
  useDataStore((state) => state.userData);
export const useAuthToken = () =>
  useDataStore((state) => state.token);
export const useStreamToken = () =>
  useDataStore((state) => state.streamToken);

// New convenience hooks for Stream data
export const useStreamRole = () =>
  useDataStore((state) => state.streamRole);
export const useStreamPermissions = () =>
  useDataStore((state) => state.streamPermissions);