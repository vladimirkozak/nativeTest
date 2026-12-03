import { useCallback, useState } from "react";
import { Product } from "../../Catalog/types";
import { cartApi } from "../api/cartApi";
import { useAuth } from "../../auth/context/AuthContext";
import { addToCartStore } from "../store/CartStore";

export const useCart = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const { isLoggedIn } = useAuth();

  const getProducts = useCallback(async () => {
    const data = await cartApi.getProducts();
    setProducts(data);
  }, []);

  const addToCart = (id: string) => {
    if (isLoggedIn) {
      // TODO
    } else {
      addToCartStore(id);
    }
  }

  return {
    products,
    getProducts,
    addToCart,
  }
};
