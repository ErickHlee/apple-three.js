import { create } from "zustand";

// Criar um novo useState
const useMacbookStore = create((set) => ({
  // Valor inicial/padrão do color vai ser esse
  color: "#2e2c2e",
  // Vai ter um trigger vai setar uma nova cor para o `color` acima
  // Recebe o `color` como parâmetro e set({color}) substitui o color para uma nova cor
  setColor: (color) => set({ color }),

  scale: 0.08,
  setScale: (scale) => set({ scale }),

  reset: () => set({ color: "#2e2c2e", scale: 0.08 }),
}));

export default useMacbookStore;
