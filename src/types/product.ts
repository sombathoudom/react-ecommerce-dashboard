export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

export type ProductCategory = string;

export interface Product {
  id: number;
  title: string;
  price: number;
  sku: string;
  stock: number;
  description: string;
  discountPercentage: number;
  category: ProductCategory;
  thumbnail: string;
  meta: ProductMeta;
}

export interface ProductInput {
  title: string;
  description: string;
  price: number;
  sku: string;
  stock: number;
  category: ProductCategory;
  // thumbnail: string;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
