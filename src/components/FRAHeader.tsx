import { useState } from "react";
import { AnimatePresence, motion } from "@/lib/motion";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Map, 
  Home, 
  FileText, 
  Brain, 
  Users, 
  AlertTriangle, 
  BookOpen, 
  BarChart3,
  Menu,
  X,
  Bell,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import fraLogo from "@/assets/fra-logo.jpg";
import { Toggle } from "@/components/ui/toggle";
import { useDarkMode } from "@/components/useDarkMode";
import { Moon, Sun } from "lucide-react";

const navigationItems = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "FRA Atlas", href: "/atlas", icon: Map },
  { name: "Claims & Records", href: "/claims", icon: FileText },
  { name: "AI Insights", href: "/insights", icon: Brain },
  { name: "Community Tools", href: "/community", icon: Users },
  { name: "Alerts & Monitoring", href: "/alerts", icon: AlertTriangle },
  { name: "Resources & Legal Aid", href: "/resources", icon: BookOpen },
  { name: "Admin & Analytics", href: "/admin", icon: BarChart3 },
];


export const FRAHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const isActive = (href: string) => {
    return location.pathname === href;
  };

  return (
    <AnimatePresence>
      <motion.header
        className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -40, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="container flex h-16 items-center justify-between px-4">
          {/* Logo & Brand */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-2">
              <img src={fraLogo} alt="FRA Atlas" className="h-8 w-12 object-cover rounded-md" />
              <div>
                <h1 className="text-lg font-bold text-primary">FRA Atlas</h1>
                <p className="text-xs text-muted-foreground">Forest Rights Management</p>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + idx * 0.05 }}
                >
                  <Link
                    to={item.href}
                    className={cn(
                      "nav-item flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      isActive(item.href)
                        ? "bg-primary text-primary-foreground active"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden xl:block">{item.name}</span>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs status-indicator-rejected">
                3
              </Badge>
            </Button>

            {/* Search */}
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <Search className="h-4 w-4" />
            </Button>

            {/* Dark Mode Toggle */}
            <Toggle
              aria-label="Toggle dark mode"
              pressed={darkMode}
              onPressedChange={toggleDarkMode}
              variant="outline"
              size="sm"
              className="flex items-center justify-center"
            >
              {darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Toggle>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden border-t border-border bg-background"
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              <nav className="container px-4 py-4 space-y-2">
                {navigationItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.4, delay: 0.1 + idx * 0.04 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-md transition-colors",
                          isActive(item.href)
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        {item.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
};