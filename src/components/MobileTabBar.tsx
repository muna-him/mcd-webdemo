import { useLocation, useNavigate } from "react-router";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  Handshake,
  MoreHorizontal,
} from "lucide-react";

const tabs = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
  { icon: Building2, label: "Properties", path: "/admin/properties" },
  { icon: Handshake, label: "Leads", path: "/admin/leads" },
  { icon: MoreHorizontal, label: "More", path: "__more__" },
];

export function MobileTabBar({ onMoreClick }: { onMoreClick: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-border shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-around h-16 px-2 safe-area-pb">
        {tabs.map((tab) => {
          const isActive =
            tab.path === "__more__"
              ? false
              : tab.path === "/admin"
                ? location.pathname === "/admin"
                : location.pathname.startsWith(tab.path);

          if (tab.path === "__more__") {
            return (
              <button
                key="more"
                onClick={onMoreClick}
                aria-label="More"
                className="flex flex-col items-center justify-center gap-0.5 w-16 h-full text-muted-foreground active:scale-95 transition-transform"
              >
                <tab.icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">{tab.label}</span>
              </button>
            );
          }

          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              aria-label={tab.label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 w-16 h-full transition-all active:scale-95",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
