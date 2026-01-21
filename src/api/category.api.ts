import { api } from "./axios";
import type { Category } from "@/types/category";

export const getCategories = async () => {
  const { data } = await api.get<Category[]>("products/category-list");
  return data;
};
