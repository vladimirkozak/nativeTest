import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createAsyncStorage } from "@react-native-async-storage/async-storage";

const storage = createAsyncStorage("cartDB");

interface ICartItem {
  productId: string,
  quantity: number,
}

interface IActions {
  addToCart: (id: string) => void;
}

interface IInitialState {
  products: ICartItem[],
  isLoading: false,
}

interface ICartState extends IActions, IInitialState {};

export const UseCartStore = create<ICartState>()(
  persist(
    (set) => ({
      products: [],
      isLoading: false,
      addToCart: (id) => {
        set(
          (state) => ({
            products: [
              { productId: id, quantity: 1 },
              ...state.products
            ]
          })
        )
      }
    }), {
      name: 'cart-storage',
      storage: createJSONStorage(() => storage)
    }
  )
);

export const productCartStore = () => UseCartStore((state) => state.products);
export const addToCartStore = (id: string) => UseCartStore.getState().addToCart(id);
