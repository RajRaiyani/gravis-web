"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, User, X, ShoppingCart, LogOut } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useGetCart } from "@/hooks/useCart";
import { useAuth } from "@/contexts/AuthContext";
import { useListProductCategories } from "@/hooks/product-category.hook";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products", hasDropdown: true },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: cart } = useGetCart();
  const cartItemCount =
    cart?.items?.reduce((total, item) => total + (item.quantity || 0), 0) ?? 0;
  const { authUser, isLoggedIn, logout } = useAuth();

  const userInitials = useMemo(() => {
    if (!authUser) return "";
    const first = authUser.first_name ?? "";
    const last = authUser.last_name ?? "";
    const firstInitial = first ? first[0].toUpperCase() : "";
    const lastInitial = last ? last[0].toUpperCase() : "";
    return (
      firstInitial + lastInitial || (authUser.email?.[0] ?? "").toUpperCase()
    );
  }, [authUser]);

  function handleLogout() {
    if (typeof window !== "undefined") {
      const confirmed = window.confirm("Are you sure you want to log out?");
      if (!confirmed) return;
    }
    logout();
    router.push("/");
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 w-full overflow-visible border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full items-center justify-between gap-6 px-4 md:h-[4.5rem] md:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/"
            className="flex items-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/logos/primary.svg"
              alt="Gravis India"
              width={171}
              height={41}
              className="h-8 w-auto md:h-9"
              priority
            />
          </Link>
        </div>

        <nav
          className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium md:flex"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className={cn(
              "relative py-1 transition-colors",
              isActive("/")
                ? "text-primary"
                : "text-slate-600 hover:text-primary",
            )}
          >
            Home
            {isActive("/") && (
              <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary" />
            )}
          </Link>
          <Link
            href="/about"
            className={cn(
              "relative py-1 transition-colors",
              isActive("/about")
                ? "text-primary"
                : "text-slate-600 hover:text-primary",
            )}
          >
            About
            {isActive("/about") && (
              <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary" />
            )}
          </Link>
          <ProductCategoriesMenu active={isActive("/products")} />
          <Link
            href="/contact"
            className={cn(
              "relative py-1 transition-colors",
              isActive("/contact")
                ? "text-primary"
                : "text-slate-600 hover:text-primary",
            )}
          >
            Contact
            {isActive("/contact") && (
              <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary" />
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <Link
            href="/cart"
            aria-label={`Shopping cart${
              cartItemCount > 0 ? `, ${cartItemCount} items` : ""
            }`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 hover:text-primary"
          >
            <ShoppingCart className="size-5" />
            {cartItemCount > 0 && (
              <span
                className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white"
                aria-hidden
              >
                {cartItemCount > 99 ? "99+" : cartItemCount}
              </span>
            )}
          </Link>

          {isLoggedIn && authUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-primary/40 hover:text-primary"
                  aria-label="Account menu"
                >
                  <Avatar size="sm">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {userInitials || <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[200px]">
                <DropdownMenuLabel className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">
                    {authUser.full_name || authUser.email}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {authUser.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => router.push("/orders")}
                  className="cursor-pointer"
                >
                  My orders
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => router.push("/account")}
                  className="cursor-pointer"
                >
                  Account settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  variant="destructive"
                  className="cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-primary md:inline-block"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary/90 md:text-sm"
              >
                Register
              </Link>
            </div>
          )}

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-primary/40 hover:text-primary md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex min-h-full w-[min(320px,100vw)] flex-col border-l border-border bg-background p-0"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <span className="text-base font-semibold text-slate-900">
                  Menu
                </span>
                <SheetClose asChild>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="rounded-lg p-2.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <X className="size-5" />
                  </button>
                </SheetClose>
              </div>
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <nav
                className="flex flex-1 flex-col gap-0.5 overflow-auto p-3"
                aria-label="Mobile navigation"
              >
                {navigationItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <SheetClose key={item.href} asChild>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center rounded-lg px-4 py-3 text-base font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-muted",
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>
              <div className="mt-auto flex flex-col gap-2 border-t border-border p-3">
                <SheetClose asChild>
                  <Link
                    href="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground transition-colors hover:bg-muted"
                  >
                    <ShoppingCart className="size-5 text-muted-foreground" />
                    <span className="font-medium">
                      Cart{cartItemCount > 0 ? ` (${cartItemCount})` : ""}
                    </span>
                  </Link>
                </SheetClose>
                {isLoggedIn && authUser ? (
                  <>
                    <div className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3">
                      <Avatar size="sm">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {userInitials || <User className="size-3.5" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">
                          {authUser.full_name || authUser.email}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {authUser.email}
                        </span>
                      </div>
                    </div>
                    <SheetClose asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-center"
                        onClick={() => router.push("/orders")}
                      >
                        My orders
                      </Button>
                    </SheetClose>
                    <SheetClose asChild>
                      <Button
                        variant="outline"
                        className="mt-1 w-full justify-center"
                        onClick={() => router.push("/account")}
                      >
                        Account settings
                      </Button>
                    </SheetClose>
                    <Button
                      variant="ghost"
                      className="w-full justify-center text-destructive hover:text-destructive"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        handleLogout();
                      }}
                    >
                      <LogOut className="mr-2 size-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <SheetClose asChild>
                      <Link
                        href="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        Login
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        Register
                      </Link>
                    </SheetClose>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function ProductCategoriesMenu({ active }: { active: boolean }) {
  const { data: categories } = useListProductCategories();

  return (
    <div className="group/products relative">
      <Link
        href="/products"
        className={cn(
          "relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors",
          active
            ? "text-primary"
            : "text-slate-600 group-hover/products:text-primary group-focus-within/products:text-primary",
        )}
        aria-haspopup="true"
      >
        Products
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="transition-transform group-hover/products:rotate-180 group-focus-within/products:rotate-180"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
        {active && (
          <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary" />
        )}
      </Link>

      {/* pt-3 keeps hover active while moving into the panel */}
      <div
        className={cn(
          "invisible absolute top-full left-1/2 z-50 w-[min(70svw,calc(100vw-2rem))] -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150",
          "group-hover/products:visible group-hover/products:opacity-100",
          "group-focus-within/products:visible group-focus-within/products:opacity-100",
        )}
      >
        <div
          className="rounded-2xl border border-slate-200 bg-white shadow-xl"
          role="menu"
          aria-label="Product categories"
        >
          <div className="scrollbar-hide grid max-h-[50svh] grid-cols-2 gap-3 overflow-y-auto p-4 sm:grid-cols-3 md:grid-cols-4 md:gap-4 md:p-5">
            {(categories ?? []).map((category) => (
              <Link
                key={category.id}
                href={`/products?category_id=${category.id}`}
                role="menuitem"
                className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-colors hover:border-primary/30 hover:bg-slate-50"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100 md:h-16 md:w-16">
                  {category.image?.url ? (
                    <Image
                      src={category.image.url}
                      alt={category.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                      unoptimized={category.image.url.startsWith("http://")}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                      —
                    </div>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  {category.name}
                </p>
              </Link>
            ))}
            {!categories?.length && (
              <div className="col-span-full flex items-center justify-center py-8 text-sm text-slate-500">
                Loading categories…
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
