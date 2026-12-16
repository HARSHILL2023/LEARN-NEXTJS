import { count } from "console";
import { create } from "zustand";

export const useCartStore = create((set) => ({
  count: 0,

  add: () => set((state) => ({
    count: state.count + 1
  }))

  remove:()=>set((state)=>({
    count:state.count-1 
  }))
}));