import { useEffect, useState } from "react";
import { catalogApi } from "../api/catalogApi";
import { Category } from "../types";

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  const load = async () => {
    const data = await catalogApi.getCategiries();
    setCategories(data);
  }

  useEffect(() => {
    load();
  }, []);

  return {
    categories,
  }
};
