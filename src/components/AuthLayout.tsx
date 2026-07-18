import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { LOGIN_PATH } from "@/const";
import {
  LayoutDashboard,
  LogOut,
  Users,
  Image,
  Building2,
  FileText,
  BookOpen,
  MessageSquareQuote,
  HelpCircle,
  Briefcase,
  Handshake,
  Activity,
  Images,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AuthLayoutSkeleton } from "./AuthLayoutSkeleton";
import { Button } from "./ui/button";
import { MobileTabBar } from "./MobileTabBar";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  path: string;
  group: "main" | "content" | "system";
}

const menuItems: MenuItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin", group: "main" },
  { icon: Building2, label: "Properties", path: "/admin/properties", group: "main" },
  { icon: Handshake, label: "Leads", path: "/admin/leads", group: "main" },
  { icon: BookOpen, label: "Blog Posts", path: "/admin/blog", group: "content" },
  { icon: FileText, label: "Pages", path: "/admin/pages", group: "content" },
  { icon: MessageSquareQuote, label: "Testimonials", path: "/admin/testimonials", group: "content" },
  { icon: HelpCircle, label: "FAQs", path: "/admin/faqs", group: "content" },
  { icon: Briefcase, label: "Jobs", path: "/admin/jobs", group: "content" },
  { icon: Images, label: "Gallery", path: "/admin/gallery", group: "content" },
  { icon: Image, label: "Media", path: "/admin/media", group: "system" },
  { icon: Users, label: "Users", path: "/admin/users", group: "system" },
  { icon: Activity, label: "Activity Logs", path: "/admin/activity-logs", group: "system" },
];

const groupLabels: Record<string, string> = {
  main: "Overview",
  content: "Content",
  system: "System",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { isLoading, user } = useAuth();

  if (isLoading) return <AuthLayoutSkeleton />;

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-6 p-8 max-w-sm w-full">
          <div className="flex flex-col items-center gap-4 text-center">
            <img
              src="/images/MCD_Logo.png"
              alt="MCD"
              className="h-10 w-auto mb-2"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <h1 className="text-2xl font-semibold tracking-tight">
              Sign in to continue
            </h1>
            <p className="text-sm text-muted-foreground">
              Access to this dashboard requires authentication.
            </p>
          </div>
          <Button
            onClick={() => { window.location.href = LOGIN_PATH; }}
            size="lg"
            className="w-full"
          >
            Sign in
          </Button>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AuthLayoutContent>{children}</AuthLayoutContent>
    </SidebarProvider>
  );
}

function AuthLayoutContent({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);

  const groups = ["main", "content", "system"] as const;

  const moreItems = menuItems.filter(
    (item) => !["/admin", "/admin/properties", "/admin/leads"].includes(item.path)
  );

  return (
    <div className="flex min-h-svh w-full bg-background">
      <Sidebar collapsible="icon" className="border-r-0 hidden md:flex">
        <SidebarHeader className="h-14 justify-center">
          <div className="flex items-center gap-2.5 px-2 w-full">
            <SidebarTrigger className="h-8 w-8 shrink-0 text-sidebar-foreground/70 hover:text-sidebar-foreground" />
            <div className="flex items-center gap-2 group-data-[collapsible=icon]:hidden">
              <img
                src="/images/MCD_Logo.png"
                alt="MCD"
                className="h-7 w-auto brightness-0 invert opacity-90"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span className="font-semibold tracking-tight text-sm text-sidebar-foreground">
                Admin
              </span>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="gap-0.5 px-2 py-1">
          {groups.map((group) => {
            const items = menuItems.filter((item) => item.group === group);
            return (
              <div key={group} className="mb-2">
                <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40 group-data-[collapsible=icon]:hidden">
                  {groupLabels[group]}
                </p>
                <SidebarMenu>
                  {items.map((item) => {
                    const isActive =
                      item.path === "/admin"
                        ? location.pathname === "/admin"
                        : location.pathname.startsWith(item.path);
                    return (
                      <SidebarMenuItem key={item.path}>
                        <SidebarMenuButton
                          isActive={isActive}
                          onClick={() => navigate(item.path)}
                          tooltip={item.label}
                          className="h-9 transition-colors duration-150"
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </div>
            );
          })}
        </SidebarContent>

        <SidebarFooter className="p-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-sidebar-accent transition-colors w-full text-left group-data-[collapsible=icon]:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Avatar className="h-8 w-8 shrink-0 ring-2 ring-sidebar-border">
                  <AvatarFallback className="text-xs font-semibold bg-sidebar-accent text-sidebar-accent-foreground">
                    {user?.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                  <p className="text-sm font-medium truncate leading-none text-sidebar-foreground">
                    {user?.name || "-"}
                  </p>
                  <p className="text-xs text-sidebar-foreground/50 truncate mt-1">
                    {user?.email || "-"}
                  </p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem
                onClick={logout}
                className="cursor-pointer text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <main className="flex-1 min-w-0 p-4 md:p-6 pb-20 md:pb-6 overflow-auto md:ml-[16rem]">
        {children}
      </main>

      <MobileTabBar onMoreClick={() => setMoreOpen(true)} />

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent side="bottom" className="h-auto rounded-t-2xl md:hidden">
          <SheetHeader className="pb-2">
            <SheetTitle className="text-base">Navigation</SheetTitle>
          </SheetHeader>
          <div className="grid grid-cols-3 gap-2 pb-4">
            {moreItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMoreOpen(false);
                  }}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "bg-muted/50 text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
