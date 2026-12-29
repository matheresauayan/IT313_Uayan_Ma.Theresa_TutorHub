import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ProfileState = { photo: string | null; setPhoto: (photo: string) => void };

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({ photo: null, setPhoto: (photo) => set({ photo }) }),
    { name: 'tutorhub:profile:v1', storage: createJSONStorage(() => AsyncStorage) },
  ),
);