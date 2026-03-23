import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { config } from "../config";

const useAppStore = create(
  persist(
    (set, get) => ({
      userId: null,
      isInitializing: false,
      initializationError: null,
      initializeUser: async () => {
        // If user already has an ID from previous session, skip initialization
        if (get().userId) return;

        set({ isInitializing: true, initializationError: null });
        try {
          const response = await fetch(config.API_ENDPOINTS.CREATE_USER, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({}),
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: Failed to create user`);
          }

          const data = await response.json();
          set({
            userId: data.user_id,
            isInitializing: false,
            initializationError: null,
          });
        } catch (error) {
          console.error("Failed to initialize user:", error);
          set({
            isInitializing: false,
            initializationError: error.message,
          });
        }
      },
    }),
    {
      name: "AIurora-storage", // Key used in AsyncStorage
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export default useAppStore;
