import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/api/category.api";

export const useCategory = () =>
  useQuery({
    queryKey: ["category"],
    queryFn: () => getCategories(),
  });
