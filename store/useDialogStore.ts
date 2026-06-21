import { create } from "zustand";

interface DialogState {
    isOpen: boolean;
    openDialog: () => void;
    closeDialog: () => void;
}

export const useDialogStore = create<DialogState>((set) => ({
    isOpen: false,
    openDialog: () => {
        console.log("updated state value...");
        set({ isOpen: true });
    },
    closeDialog: () => set({ isOpen: false }),
}));
