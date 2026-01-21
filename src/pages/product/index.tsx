import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Plus, SearchIcon, SlidersHorizontal } from "lucide-react";
import { NavLink } from "react-router";
import { ROUTE_PATH } from "@/lib/route";
// import { useProducts } from "@/hooks/use-products";
import { ProductTable } from "./components/product-table";
import { DatePicker } from "@/components/date-picker";
import { useState } from "react";
import type { PaginationState } from "@tanstack/react-table";
import { useProducts } from "@/hooks/use-products";

export default function Product() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const { data, isLoading, error } = useProducts({
    limit: pagination.pageSize,
    skip: pagination.pageIndex * pagination.pageSize,
  });

  console.log("page", pagination);
  console.log("data", data);

  return (
    <>
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <InputGroup className="w-full max-w-none ">
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>

          <div className="flex flex-col gap-2 md:flex-row md:shrink-0">
            <Button className="w-full md:w-auto">
              <Download /> Export
            </Button>

            <NavLink to={ROUTE_PATH.ProductCreate}>
              <Button className="w-full md:w-auto">
                <Plus /> Add Product
              </Button>
            </NavLink>
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs defaultValue="account" className="w-full lg:w-auto">
            <TabsList className="flex w-full flex-wrap">
              <TabsTrigger value="account">All Product</TabsTrigger>
              <TabsTrigger value="published">Published</TabsTrigger>
              <TabsTrigger value="lowstock">Low Stock</TabsTrigger>
              <TabsTrigger value="draft">Draft</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <InputGroup className="w-full max-w-none md:max-w-xs">
              <InputGroupInput placeholder="Search Product" />
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
            </InputGroup>

            <DatePicker />

            <Button variant="outline" className="w-full md:w-auto">
              <SlidersHorizontal /> Filters
            </Button>
          </div>
        </div>
        <ProductTable
          products={data?.products || []}
          total={data?.total || 0}
          pagination={pagination}
          setPagination={setPagination}
          loading={isLoading}
          error={error as Error | null}
        />
      </div>
    </>
  );
}
