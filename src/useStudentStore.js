import { create } from 'zustand';
import { toast } from 'react-toastify';
import { supabase } from './supabaseClient';

export const useStudentStore = create((set) => ({
    students: [],
    user: null,

    signUp: async(email, password) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
            });
            if (error) throw error;
            set({ user: data.user });
            toast.success('Account created successfully!');
        } catch (error) {
            toast.error(error.message || 'Error signing up');
        }
    },

    signIn: async(email, password) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            if (error) throw error;
            set({ user: data.user });
            toast.success('Signed in successfully!');
        } catch (error) {
            toast.error(error.message || 'Error signing in');
        }
    },

    signOut: async() => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            set({ user: null, students: [] });
            toast.success('Signed out successfully!');
        } catch (error) {
            toast.error(error.message || 'Error signing out');
        }
    },

    getRecords: async() => {
        try {
            const { data, error } = await supabase
                .from('students')
                .select('*')
                .order("id", { ascending: true });

            if (error) throw error;
            set({ students: data });
        } catch (error) {
            toast.error(error.message || 'Error fetching records');
        }
    },
    updateRecord: async(id, updatedData) => {
        try {
            const { data, error } = await supabase
                .from('students')
                .update(updatedData)
                .eq('id', id);

            if (error) throw error;
            set((store) => ({
                students: store.students.map((student) =>
                    student.id === id ? data[0] : student,
                ),
            }));
            toast.success('Record updated successfully!');
        } catch (error) {
            toast.error(error.message || 'Error updating record');
        }
    },
    addRecord: async(newData) => {
        try {
            const { data, error } = await supabase
                .from('students')
                .insert(newData)
                .select();

            if (error) throw error;
            set((store) => ({
                students: [...store.students, data[0]]
            }));
            toast.success('Record added successfully!');
        } catch (error) {
            toast.error(error.message || 'Error adding record');
        }
    },
    deleteRecord: async(id) => {
        try {
            const { error } = await supabase
                .from('students')
                .delete()
                .eq('id', id);

            if (error) throw error;

            set((store) => ({
                students: store.students.filter(
                    (student) => student.id !== id
                )
            }));

            toast.success('Record deleted successfully!');
        } catch (error) {
            toast.error(error.message || 'Error deleting record');
        }
    },
}));