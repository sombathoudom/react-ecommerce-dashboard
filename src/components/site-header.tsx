import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem, SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";
import { useLocation } from "react-router";
export function SiteHeader() {
  const location = useLocation();
  function getRouteTitle(pathname: string): string {
    const segment = pathname.split("/").filter(Boolean).at(-1);

    if (!segment) return "";

    return segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }
  // console.log(getRouteTitle(location.pathname));
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-0 shadow-sm transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium capitalize">
          {getRouteTitle(location.pathname) || "Dashboard"}
        </h1>
        <div className="ml-auto flex items-center gap-4">
          <Select>
            <SelectTrigger className="w-30">
              <SelectValue placeholder="Nik Shop" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="nikshop">Nik Shop</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="relative">
            <Badge
              className="absolute -top-2 left-2 right-3 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
              variant="destructive"
            >
              99
            </Badge>
            <Bell />
          </div>
          <Avatar className="rounded-sm">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
