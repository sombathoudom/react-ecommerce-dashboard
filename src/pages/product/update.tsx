
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { DollarSign, Plus, X } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useCategory } from "@/hooks/use-categries";
import { Button } from "@/components/ui/button";
import { useParams, NavLink } from "react-router";
import { useProductById, useUpdateProduct } from "@/hooks/use-products";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useEffect } from "react";
import { formSchema } from "./create";
import { ROUTE_PATH } from "@/lib/route";

type FormData = z.infer<typeof formSchema>;

export default function ProductUpdate() {
  const { id } = useParams<{ id: string }>();
  const category = useCategory();
  const productDetail = useProductById(id!);
  const updateProduct = useUpdateProduct();
  const { register, handleSubmit, control, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: productDetail.data,
  });

  useEffect(() => {
  if (productDetail.data) {
    reset({
      title: productDetail.data.title,
      description: productDetail.data.description,
      price: productDetail.data.price,
      discount_percentage: productDetail.data.discountPercentage,
      sku: productDetail.data.sku,
      stock: productDetail.data.stock,
      category: productDetail.data.category,
    });
  }
}, [productDetail.data, reset]);

  const onSubmit = async (data: FormData) => {

    updateProduct.mutateAsync({
      id:id!,
      payload: data,
     
    }, {
       onSuccess: () => {
       alert("Product Updated Successfully");
      },
      onError: (e) => {
        console.error(e);
      }
    })
  };
  return (
      <div className="flex flex-col gap-4 space-y-4">
        <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={ROUTE_PATH.product} className="text-primary">Product</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Edit Product</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex gap-4">
        <NavLink to={ROUTE_PATH.product}><Button variant="outline"><X/> Cancel</Button></NavLink>
        <Button type="submit" form="update-product" disabled={updateProduct.isPending}> <Plus /> Save Product</Button>
        </div>
        </div>
        <form id="update-product" onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        <div className="md:col-span-3 space-y-8">
          <Card className="border-0 outline-0">
            <CardHeader>
              <CardTitle>General Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="ptitle" className="text-foreground-muted">Product Name</Label>
              <Input type="text" id="ptitle" placeholder="Type product name here..."  {...register("title")}/>
              <Label htmlFor="pdesc">Description</Label>
              <Textarea id="pdes" placeholder="Type product description here..." cols={20} {...register("description")}/>
            </CardContent>
          </Card>
          <Card className="border-0 outline-0">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="baseprice">Base Price</Label>
              <InputGroup>
                <InputGroupInput placeholder="Type base price here..." type="number" step="0.01" {...register("price", { valueAsNumber: true })}/>
                <InputGroupAddon>
                 <DollarSign />
                </InputGroupAddon>
              </InputGroup>
              <Label htmlFor="baseprice">Discount Percentage (%)</Label>
              <Input id="baserprice" placeholder="Type discount percentage..." type="number" step="0.01" {...register("discount_percentage", {
                valueAsNumber: true,
              })}/>
            </CardContent>
          </Card>
          <Card className="border-0 outline-0">
            <CardHeader>
              <CardTitle>Inventory</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input type="text" id="sku" placeholder="Type product SKU here..." {...register("sku")}/>
              </div>
              <div className="space-y-2">
              <Label htmlFor="pstock">Quality</Label>
              <Input type="number" id="pstock" placeholder="Type product quality here..." {...register("stock", { valueAsNumber: true })}/>
              </div>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card className="border-0">
            <CardHeader>
              <CardTitle>Category</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="email">Product Category</Label>
               <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {category.data?.map((category) => (
                        <SelectItem value={category} key={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
            />
            </CardContent>
          </Card>
        </div>
        </form>
      </div>
   


  );
}
