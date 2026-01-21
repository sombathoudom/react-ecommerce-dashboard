import {type Icon } from "@tabler/icons-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { NavItem } from "@/layouts/type";
import { matchPath, NavLink, useLocation } from "react-router";

export function checkIsActive(href: string, item: NavItem, mainNav = false) {
  return (
    href === item.url || // /endpint?search=param
    href.split("?")[0] === item.url || // endpoint
    !!item?.items?.filter((i) => i.url === href).length || // if child nav is active
    (mainNav &&
      href.split("/")[1] !== "" &&
      href.split("/")[1] === item?.url?.split("/")[1])
  );
}


function isRouteActive(
  pathname: string,
  route: string
): boolean {
  if (route === "/") {
    return pathname === "/";
  }
  return Boolean(
    matchPath({ path: route, end: false }, pathname)
  );
}

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: Icon;
  }[];
}) {
  const location = useLocation();
  const isActive= (pathname:string)=> isRouteActive(location.pathname, pathname); 
  return (
    <SidebarGroup className="p-0">
      <SidebarGroupContent className="flex flex-col">
        {/* <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <SidebarMenuButton
              tooltip="Quick Create"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
            >
              <IconCirclePlusFilled />
              <span>Quick Create</span>
            </SidebarMenuButton>
            <Button
              size="icon"
              className="size-8 group-data-[collapsible=icon]:opacity-0"
              variant="outline"
            >
              <IconMail />
              <span className="sr-only">Inbox</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu> */}
        <SidebarMenu className="gap-0">
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <NavLink to={item.url} end>
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={isActive(item.url)}
                  className="rounded-none active:bg-transparent data-[active=true]:bg-transparent px-10 py-9 hover:bg-accent/10 cursor-pointer data-[active=true]:font-normal relative group overflow-visible"
                >
                  <div
                    className="w-1 rounded-tr-full rounded-br-full h-full bg-white absolute left-0 top-0 opacity-0 group-data-[active=true]:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </NavLink>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
