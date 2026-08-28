import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
  ChevronRight,
  ExternalLink,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router";
import { AuthLayoutSkeleton } from "./AuthLayoutSkeleton";
import { Button } from "./ui/button";
import { MobileTabBar } from "./MobileTabBar";
import { cn } from "@/lib/utils";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  path: string;
  group: "main" | "content" | "system";
}

const menuItems: MenuItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin", group: "main" },
  { icon: Building2, label: "Properties", path: "/admin/properties", group: "main" },
  { icon: Handshake, label: "Leads & Enquiries", path: "/admin/leads", group: "main" },
  { icon: BookOpen, label: "Blog Posts", path: "/admin/blog", group: "content" },
  { icon: FileText, label: "Pages", path: "/admin/pages", group: "content" },
  { icon: MessageSquareQuote, label: "Testimonials", path: "/admin/testimonials", group: "content" },
  { icon: HelpCircle, label: "FAQs", path: "/admin/faqs", group: "content" },
  { icon: Briefcase, label: "Job Openings", path: "/admin/jobs", group: "content" },
  { icon: Images, label: "Photo Gallery", path: "/admin/gallery", group: "content" },
  { icon: Image, label: "Media Library", path: "/admin/media", group: "system" },
  { icon: Users, label: "User Access", path: "/admin/users", group: "system" },
  { icon: Activity, label: "Activity Logs", path: "/admin/activity-logs", group: "system" },
];

const groupLabels: Record<string, string> = {
  main: "Overview",
  content: "Content Management",
  system: "Platform & Security",
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { isLoading, user } = useAuth();

  if (isLoading) return <AuthLayoutSkeleton />;

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-obsidian relative overflow-hidden">
        {/* Ambient glow */}
        <div
          aria-hidden
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(197,163,85,0.15) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)" }}
        />

        <div className="flex flex-col items-center gap-6 p-8 max-w-md w-full relative z-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shadow-luxury backdrop-blur-xl mb-1">
              <img
                src="/images/MCD_Logo.png"
                alt="MCD"
                className="h-9 w-auto brightness-0 invert"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase border border-gold/40 text-gold bg-gold/10">
              <Sparkles className="w-3 h-3 text-gold" />
              Mcdavidson CMS
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Authentication Required
            </h1>
            <p className="text-sm text-white/60 max-w-xs">
              Sign in to manage properties, listings, client leads, and website publications.
            </p>
          </div>
          <Button
            onClick={() => { window.location.href = LOGIN_PATH; }}
            size="lg"
            className="w-full rounded-xl font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] shadow-gold-glow text-obsidian"
            style={{
              background: "linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)",
            }}
          >
            Sign In to Dashboard
          </Button>
          <Link
            to="/"
            className="text-xs text-white/50 hover:text-white flex items-center gap-1.5 transition-colors no-underline"
          >
            Return to main website <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>
    );
  }

  return <AuthLayoutContent>{children}</AuthLayoutContent>;
}

function AuthLayoutContent({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const groups = ["main", "content", "system"] as const;

  const moreItems = menuItems.filter(
    (item) => !["/admin", "/admin/properties", "/admin/leads"].includes(item.path)
  );

  const userInitial = user?.name?.charAt(0).toUpperCase() || "A";

  return (
    <div className="flex min-h-svh w-full bg-[hsl(40,20%,97%)]">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col fixed inset-y-0 left-0 z-40 transition-all duration-300 ease-in-out admin-sidebar-bg",
          collapsed ? "w-[72px]" : "w-[260px]"
        )}
        style={{ boxShadow: "6px 0 30px rgba(6,21,45,0.25)" }}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-20 px-4 border-b border-white/10 shrink-0">
          {!collapsed ? (
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src="/images/MCD_Logo.png"
                  alt="MCD"
                  className="h-5 w-auto brightness-0 invert opacity-95"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm text-white tracking-tight truncate">
                    MCD CMS
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-gold/20 text-gold border border-gold/40">
                    PRO
                  </span>
                </div>
                <p className="text-[11px] text-white/40 truncate">Content Hub</p>
              </div>
            </div>
          ) : (
            <div className="mx-auto">
              <img
                src="/images/MCD_Logo.png"
                alt="MCD"
                className="h-6 w-auto brightness-0 invert opacity-90"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all shrink-0"
            aria-label="Toggle sidebar"
          >
            <ChevronRight className={cn("h-4 w-4 transition-transform duration-300", collapsed ? "" : "rotate-180")} />
          </button>
        </div>

        {/* Live Site Quick Action */}
        {!collapsed && (
          <div className="px-3 pt-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/70 bg-white/5 hover:bg-white/10 hover:text-white border border-white/8 transition-all duration-200 no-underline group"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Website
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" />
            </a>
          </div>
        )}

        {/* Nav Groups */}
        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-1 scrollbar-thin-sidebar">
          {groups.map((group, gi) => {
            const items = menuItems.filter((item) => item.group === group);
            return (
              <div key={group} className={gi > 0 ? "mt-4" : ""}>
                {!collapsed && (
                  <p className="px-3 pt-2 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/30 select-none">
                    {groupLabels[group]}
                  </p>
                )}
                {collapsed && gi > 0 && (
                  <div className="mx-2 my-2.5 h-px bg-white/10" />
                )}
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const isActive =
                      item.path === "/admin"
                        ? location.pathname === "/admin"
                        : location.pathname.startsWith(item.path);
                    return (
                      <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        title={collapsed ? item.label : undefined}
                        className={cn(
                          "group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200",
                          collapsed ? "justify-center" : "",
                          isActive
                            ? "admin-nav-active"
                            : "text-white/60 hover:text-white hover:bg-white/8"
                        )}
                      >
                        <item.icon
                          className={cn(
                            "shrink-0 transition-transform duration-200 group-hover:scale-110",
                            collapsed ? "h-5 w-5" : "h-4 w-4",
                            isActive ? "text-gold" : "text-white/60 group-hover:text-white"
                          )}
                          strokeWidth={isActive ? 2.2 : 1.8}
                        />
                        {!collapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                        {!collapsed && isActive && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_hsl(38,65%,52%)] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer – User Profile */}
        <div className="p-3 border-t border-white/10 shrink-0 bg-black/20">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex items-center gap-3 w-full rounded-xl p-2 hover:bg-white/10 transition-all text-left focus:outline-none",
                  collapsed ? "justify-center" : ""
                )}
              >
                <Avatar className="h-9 w-9 shrink-0 ring-2 ring-gold/40 shadow-sm">
                  <AvatarFallback className="text-xs font-bold text-obsidian" style={{ background: "linear-gradient(135deg, #C5A355, #F0D080)" }}>
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate text-white leading-tight">
                      {user?.name || "Administrator"}
                    </p>
                    <p className="text-[11px] text-white/45 truncate mt-0.5">
                      {user?.email || "admin@mcdavidson.com"}
                    </p>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="right" className="w-56 mb-2 bg-obsidian text-white border-white/15 shadow-luxury">
              <div className="px-3 py-2 border-b border-white/10">
                <p className="text-xs font-bold text-white">{user?.name || "Administrator"}</p>
                <p className="text-[11px] text-white/50 truncate mt-0.5">{user?.email || "admin@mcdavidson.com"}</p>
              </div>
              <div className="p-1">
                <DropdownMenuItem asChild>
                  <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-2 py-1.5 text-xs text-white/80 hover:text-white cursor-pointer rounded-md focus:bg-white/10"
                  >
                    <ExternalLink className="mr-2 h-3.5 w-3.5 text-gold" />
                    <span>View Public Website</span>
                  </a>
                </DropdownMenuItem>
              </div>
              <DropdownMenuSeparator className="bg-white/10" />
              <div className="p-1">
                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-rose-400 focus:text-rose-300 focus:bg-rose-500/15 rounded-md px-2 py-1.5 text-xs font-medium"
                >
                  <LogOut className="mr-2 h-3.5 w-3.5" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main content */}
      <main
        className={cn(
          "flex-1 min-w-0 transition-all duration-300 ease-in-out",
          collapsed ? "md:ml-[72px]" : "md:ml-[260px]"
        )}
      >
        <div className="p-4 md:p-8 max-w-7xl mx-auto pb-28 md:pb-12 min-h-screen">
          {children}
        </div>
      </main>

      <MobileTabBar onMoreClick={() => setMoreOpen(true)} />

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent side="bottom" className="h-auto rounded-t-3xl md:hidden bg-obsidian border-white/15 text-white">
          <SheetHeader className="pb-3 border-b border-white/10">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-base text-white font-bold">CMS Sections</SheetTitle>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gold flex items-center gap-1 font-semibold"
              >
                View Website <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </SheetHeader>
          <div className="grid grid-cols-3 gap-2.5 py-4">
            {moreItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMoreOpen(false);
                  }}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3.5 rounded-2xl transition-all border",
                    isActive
                      ? "bg-gold/15 border-gold/40 text-gold"
                      : "bg-white/5 border-white/8 text-white/70 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="text-[11px] font-semibold text-center leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
