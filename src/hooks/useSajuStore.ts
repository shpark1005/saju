import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface SajuData {
  year: string;
  month: string;
  day: string;
  hour?: string;
  isLunar: boolean;
  gender: 'male' | 'female' | '';
}

interface SajuState {
  data: SajuData;
  setField: <K extends keyof SajuData>(field: K, value: SajuData[K]) => void;
  reset: () => void;
}

const initialData: SajuData = {
  year: '',
  month: '',
  day: '',
  hour: '',
  isLunar: false,
  gender: '',
};

export const useSajuStore = create<SajuState>()(
  persist(
    (set) => ({
      data: initialData,
      setField: (field, value) =>
        set((state) => ({
          data: { ...state.data, [field]: value },
        })),
      reset: () => set({ data: initialData }),
    }),
    {
      name: 'saju-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
