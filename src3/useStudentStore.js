import { create } from "zustand";

export const useStudentStore = create((set) => ({
    records: [],
    isLoading: false,
    error: null,

    setRecords: (records) => set({
        records,
        error: null
    }),

    setLoading: (isLoading) => set({
        isLoading
    }),

    setError: (error) => set({
        error
    }),

    clearRecords: () => set({
        records: [],
        isLoading: false,
        error: null
    })
}));