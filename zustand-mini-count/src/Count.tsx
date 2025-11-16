import { create } from "zustand";

type Store = {
  count: number;
  inc: () => void;
  dec: () => void;
  reset: () => void;
};

const useStore = create<Store>()((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
  dec: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set(() => ({ count:  1})),
}));

export function Counter() {
  const { count, inc, dec, reset } = useStore();
  return (
    <div>
      <span>{count}</span>
      <button onClick={inc}>One up</button>
      <button onClick={dec}>One down</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
