import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Menu, 
  Moon, 
  Sun, 
  ChevronDown, 
  LogOut,
  FileText,
  LayoutGrid,
  Zap,
  ArrowRightCircle,
  ArrowLeftCircle,
  Shield,
  Edit
} from "lucide-react";
import { toolCategories } from "@/lib/pdfTools";

const categoryIcons: Record<string, typeof LayoutGrid> = {
  organize: LayoutGrid,
  optimize: Zap,
  "convert-to-pdf": ArrowRightCircle,
  "convert-from-pdf": ArrowLeftCircle,
  security: Shield,
  edit: Edit
};

export function Header() {
  const [location] = useLocation();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="hidden sm:inline-block font-bold text-xl">PineToolsHub</span>
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent" data-testid="nav-tools-trigger">
                  All Tools
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[600px] p-4">
                    <div className="grid grid-cols-2 gap-4">
                      {toolCategories.map((category) => {
                        const IconComponent = categoryIcons[category.id] || LayoutGrid;
                        return (
                          <div key={category.id} className="space-y-2">
                            <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
                              <IconComponent className="w-4 h-4 text-primary" />
                              {category.name}
                            </div>
                            <ul className="space-y-1">
                              {category.tools.slice(0, 4).map((tool) => (
                                <li key={tool.id}>
                                  <Link 
                                    href={`/tools/${tool.slug}`}
                                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                                    data-testid={`nav-tool-${tool.slug}`}
                                  >
                                    {tool.name}
                                  </Link>
                                </li>
                              ))}
                              {category.tools.length > 4 && (
                                <li>
                                  <Link 
                                    href={`/#${category.id}`}
                                    className="block text-sm text-primary hover:underline py-1"
                                  >
                                    View all {category.tools.length} tools
                                  </Link>
                                </li>
                              )}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link 
                    href={link.href}
                    className={`inline-flex items-center px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                      location === link.href ? "text-primary" : "text-muted-foreground"
                    }`}
                    data-testid={`nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>

            {isLoading ? (
              <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
            ) : isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 px-2" data-testid="button-user-menu">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} className="object-cover" />
                      <AvatarFallback>
                        {user.firstName?.[0] || user.email?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline-block text-sm font-medium">
                      {user.firstName || user.email?.split("@")[0]}
                    </span>
                    <ChevronDown className="h-4 w-4 hidden sm:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" className="flex items-center cursor-pointer" data-testid="button-logout">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild data-testid="button-login">
                <a href="/api/login">Log in</a>
              </Button>
            )}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <FileText className="w-6 h-6 text-primary" />
                    PineToolsHub
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        location === link.href ? "text-primary" : "text-muted-foreground"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="border-t pt-4 mt-2">
                    <p className="text-sm font-semibold mb-3">PDF Tools</p>
                    {toolCategories.map((category) => {
                      const IconComponent = categoryIcons[category.id] || LayoutGrid;
                      return (
                        <div key={category.id} className="mb-4">
                          <div className="flex items-center gap-2 text-sm font-medium mb-2">
                            <IconComponent className="w-4 h-4 text-primary" />
                            {category.name}
                          </div>
                          <ul className="space-y-1 pl-6">
                            {category.tools.slice(0, 3).map((tool) => (
                              <li key={tool.id}>
                                <Link
                                  href={`/tools/${tool.slug}`}
                                  className="text-sm text-muted-foreground hover:text-foreground"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {tool.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
