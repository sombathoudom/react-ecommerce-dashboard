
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
import { Textarea } from "@/components/ui/textarea"
import { DollarSign, Plus, X } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"
import { useCategory } from "@/hooks/use-categries";
import { Button } from "@/components/ui/button";
import {  useCreateProduct } from "@/hooks/use-products";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { NavLink } from "react-router";
import { ROUTE_PATH } from "@/lib/route";
import Loading from "@/components/loading";


export const formSchema = z.object({
  title: z.string().min(5).max(32),
  description: z.string().min(10).max(300),
  price: z.number().positive(),
  discount_percentage: z.number().min(0).max(100),
  sku: z.string().min(5),
  stock: z.number().positive(),
  category: z.string(),
});

type FormData = z.infer<typeof formSchema>;

export default function ProductCreate() {
  const category = useCategory();
  const product = useCreateProduct();
  const { register, handleSubmit, control,  formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });
  if(category.isFetching) return <Loading/>
  const onSubmit = async (data: FormData) => {
    product.mutateAsync(data, {
      onError: (e) => {
        console.error(e);
      },
      onSuccess: () => {
        alert("Product created successfully");
      }
    });
  };
  return (
      <div className="flex flex-col gap-4 space-y-2 md:space-y-4">
        <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={ROUTE_PATH.product} className="text-primary">Product</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Add Product</BreadcrumbLink>
            </BreadcrumbItem>
           
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex gap-4">
        <NavLink to={ROUTE_PATH.product}><Button variant="outline"><X/> Cancel</Button></NavLink>
        <Button type="submit" form="product-form"  disabled={product.isPending}> <Plus /> Add Product</Button>
        </div>
        </div>
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4" id="product-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="md:col-span-3 space-y-8">
          <Card className="border-0 outline-0">
            <CardHeader>
              <CardTitle>General Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="ptitle" className="text-foreground-muted">Product Name</Label>
              <Input type="text" id="ptitle" placeholder="Type product name here..."  aria-invalid={!!errors.title}  {...register("title")}/>
              <Label htmlFor="pdesc">Description</Label>
              <Textarea id="pdes" placeholder="Type product description here..." aria-invalid={!!errors.description} cols={20} {...register("description")}/>
            </CardContent>
          </Card>
          <Card className="border-0 outline-0">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="baseprice">Base Price</Label>
              <InputGroup>
                <InputGroupInput placeholder="Type base price here..." type="number" step="0.01" aria-invalid={!!errors.price} {...register("price", { valueAsNumber: true })}/>
                <InputGroupAddon>
                 <DollarSign />
                </InputGroupAddon>
              </InputGroup>
              <Label htmlFor="baseprice">Discount Percentage (%)</Label>
              <Input id="baserprice" placeholder="Type discount percentage..." type="number"  aria-invalid={!!errors.discount_percentage} {...register("discount_percentage", {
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
              <Input type="text" id="sku" placeholder="Type product SKU here..." aria-invalid={!!errors.sku} {...register("sku")}/>
              </div>
              <div className="space-y-2">
              <Label htmlFor="pstock">Quality</Label>
              <Input type="number" id="pstock" placeholder="Type product quality here..." aria-invalid={!!errors.stock} {...register("stock", { valueAsNumber: true })}/>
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
                  <Select onValueChange={field.onChange}>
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
