import { api } from "./axios";
import type { ProductResponse, ProductInput, Product } from "@/types/product";

export const getProducts = async ({
  limit = 10,
  skip = 0,
}: {
  limit?: number;
  skip?: number;
}) => {
  const { data } = await api.get<ProductResponse>(`/product`, {
    params: {
      limit,
      skip,
      select: "title,price,sku,stock,category,thumbnail,meta",
    },
  });
  return data;
};

export const getProductById = async (id: string) => {
  const { data } = await api.get<Product>(`/product/${id}`);
  return data;
};

export const createProduct = async (payload: ProductInput) => {
  const { data } = await api.post("/products/add", payload);
  return data;
};

export const updateProduct = async (
  id: string,
  payload: Partial<ProductInput>,
) => {
  const { data } = await api.put(`/product/${id}`, payload);
  return data;
};

export const deleteProduct = async (id: string) => {
  const { data } = await api.delete(`/product/${id}`);
  return data;
};
