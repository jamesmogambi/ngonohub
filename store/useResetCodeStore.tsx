// stores/useResetCodeStore.ts
import { create } from "zustand";

type ResetCodeStore = {
    resetCode: string | null;
    setResetCode: (code: string) => void;
    clearResetCode: () => void;
};

export const useResetCodeStore = create<ResetCodeStore>((set) => ({
    resetCode: null,
    setResetCode: (code: string) => set({ resetCode: code }),
    clearResetCode: () => set({ resetCode: null }),
}));
