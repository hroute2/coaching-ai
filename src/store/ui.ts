import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface UIState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // Theme
  theme: 'light' | 'dark' | 'system';
  
  // Command Palette
  commandPaletteOpen: boolean;
  
  // Notifications
  notificationCenterOpen: boolean;
  
  // Tour
  tourActive: boolean;
  tourStep: number;
  
  // Loading states
  isLoading: boolean;
  
  // Actions
  setSidebarOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  toggleCommandPalette: () => void;
  toggleNotificationCenter: () => void;
  startTour: () => void;
  nextTourStep: () => void;
  endTour: () => void;
  setLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set, get) => ({
        sidebarOpen: true,
        sidebarCollapsed: false,
        theme: 'system',
        commandPaletteOpen: false,
        notificationCenterOpen: false,
        tourActive: false,
        tourStep: 0,
        isLoading: false,
        
        setSidebarOpen: (open) => set({ sidebarOpen: open }),
        setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
        setTheme: (theme) => {
          set({ theme });
          // Apply theme to document
          if (theme === 'dark' || 
              (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        },
        toggleCommandPalette: () => set((state) => ({ 
          commandPaletteOpen: !state.commandPaletteOpen 
        })),
        toggleNotificationCenter: () => set((state) => ({ 
          notificationCenterOpen: !state.notificationCenterOpen 
        })),
        startTour: () => set({ tourActive: true, tourStep: 0 }),
        nextTourStep: () => set((state) => ({ tourStep: state.tourStep + 1 })),
        endTour: () => set({ tourActive: false, tourStep: 0 }),
        setLoading: (loading) => set({ isLoading: loading }),
      }),
      {
        name: 'ui-storage',
        partialize: (state) => ({
          sidebarCollapsed: state.sidebarCollapsed,
          theme: state.theme,
        }),
      }
    ),
    {
      name: 'ui-store',
    }
  )
);