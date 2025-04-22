
import { NavLink } from "react-router-dom";
import { 
  BarChart3, 
  Gauge, 
  PenSquare, 
  MessageSquare, 
  User,
  Menu,
  X,
  Home,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/components/ui/sidebar-provider";

// Navigation items
const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    title: "Sensor Stats",
    href: "/sensor-stats",
    icon: Gauge,
  },
  {
    title: "Manual Entry",
    href: "/manual-entry",
    icon: PenSquare,
  },
  {
    title: "Chat",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
];

export function Sidebar() {
  const { isOpen, toggle } = useSidebar();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={toggle}
        />
      )}

      {/* Sidebar */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-primary-green text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:w-64 lg:flex lg:flex-col lg:min-h-screen",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-sidebar-border">
          <div className="flex items-center space-x-2">
            <div className="bg-white p-1 rounded">
              <div className="w-6 h-6 bg-primary-green rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">NT</span>
              </div>
            </div>
            <span className="text-lg font-bold">NutriTech</span>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden text-white hover:bg-sidebar-accent"
            onClick={toggle}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <NavLink 
            to="/" 
            className={({ isActive }) => cn(
              "flex items-center px-3 py-2 rounded-md text-sm font-medium mb-1",
              isActive 
                ? "bg-accent-lime text-primary-green" 
                : "text-white hover:bg-primary-green/80"
            )}
            end
          >
            <Home className="mr-2 h-5 w-5" />
            Home
          </NavLink>

          <div className="mt-6">
            <div className="px-3 mb-2 text-xs font-semibold text-white/70 uppercase tracking-wider">
              Main Menu
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) => cn(
                    "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-accent-lime text-primary-green" 
                      : "text-white hover:bg-primary-green/80"
                  )}
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.title}</span>
                  {item.href === "/dashboard" && (
                    <div className="ml-auto bg-white/20 text-white text-xs py-0.5 px-1.5 rounded-full">
                      New
                    </div>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-accent-lime flex items-center justify-center text-primary-green font-bold">
              U
            </div>
            <div className="ml-2">
              <p className="text-sm font-medium">User Name</p>
              <p className="text-xs text-white/70">Farmer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile toggle button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-4 z-40 rounded-full shadow-lg bg-primary-green text-white border-accent-lime lg:hidden"
        onClick={toggle}
      >
        <Menu className="h-5 w-5" />
      </Button>
    </>
  );
}
