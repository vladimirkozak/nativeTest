import { useEffect, useState } from "react";
import { Product } from "../types";
import { catalogApi } from "../api/catalogApi";

export const useProducts = (slug?: string) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await catalogApi.getProducts(slug);
      setProducts(data);
    };
    load();
  }, [slug]);

  return {
    products,
  }
};
