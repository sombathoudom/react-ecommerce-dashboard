import { useQuery, useMutation, keepPreviousData } from "@tanstack/react-query";
import {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct
} from "@/api/product.api";

import type { ProductInput } from "@/types/product";

export const useProducts = ({ limit, skip }: { limit: number; skip: number }) =>
  useQuery({
    queryKey: ["products", limit, skip],
    queryFn: async () => await getProducts({ limit, skip }),
    placeholderData: keepPreviousData,
  });

export const useCreateProduct = () =>
  useMutation({
    mutationFn: createProduct,
  });

export const useUpdateProduct = () =>
  useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ProductInput }) =>
      updateProduct(id, payload),
  });

export const useProductById = (id: string) =>
  useQuery({
    queryKey: ["productsDetail", id],
    queryFn: () => getProductById(id),
  });

export const useDeleteProduct = () =>
  useMutation({
    mutationFn: deleteProduct,
  });
