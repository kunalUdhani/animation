import { create } from 'zustand'

export const useStore = create((set) => ({
  activeWire: null,
  selectedRoute: '/',
  isAnimating: false,
  setActiveWire: (wire) => set({ activeWire: wire }),
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  setAnimating: (status) => set({ isAnimating: status }),
}))
