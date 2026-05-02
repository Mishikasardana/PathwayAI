import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      // Profile
      profile: null,
      setProfile: (profile) => set({ profile }),
      updateProfile: (updates) => set((s) => ({ profile: { ...s.profile, ...updates } })),

      // Dream Path result
      dreamPath: null,
      setDreamPath: (dp) => set({ dreamPath: dp }),

      // Chat history
      chatHistory: [],
      addChatMessage: (msg) => set((s) => ({ chatHistory: [...s.chatHistory, msg] })),
      clearChat: () => set({ chatHistory: [] }),

      // Tasks
      tasks: [],
      setTasks: (tasks) => set({ tasks }),
      toggleTask: (id) => set((s) => ({
        tasks: s.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)
      })),

      // Loan score
      loanScore: null,
      setLoanScore: (ls) => set({ loanScore: ls }),

      // App state
      activeTab: 'dashboard',
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: 'pathwayai-store',
      partialState: (s) => ({
        profile: s.profile,
        dreamPath: s.dreamPath,
        chatHistory: s.chatHistory,
        tasks: s.tasks,
        loanScore: s.loanScore,
      }),
    }
  )
)
