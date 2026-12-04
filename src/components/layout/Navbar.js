"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import ThemeToggle from "./ThemeToggle";
import Logo from "@/components/common/Logo";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const links = navigation.filter((n) => !n.cta);
  const cta = navigation.find((n) => n.cta);

  const isActive = (item) =>
    item.children
      ? item.children.some((c) => pathname.startsWith(c.href))
      : item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

  const linkCls = (item) =>
    cn("inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors hover:bg-accent",
      isActive(item) && "text-blue-600 dark:text-blue-400");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="GCCI Home">
          <span className="rounded-md bg-white p-1 ring-1 ring-black/10">
            <Logo className="h-10 w-auto" priority />
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className={linkCls(item)}>
                  {item.label} <ChevronDown className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72">
                  {item.children.map((c) => (
                    <DropdownMenuItem key={c.href} onClick={() => router.push(c.href)} className="cursor-pointer py-2">
                      {c.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link key={item.label} href={item.href} className={linkCls(item)}>{item.label}</Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          {/* <ThemeToggle /> */}
          <Link href={cta.href} className={cn(buttonVariants(), "hidden bg-blue-600 text-white hover:bg-blue-500 sm:inline-flex")}>
            {cta.label}
          </Link>

          {/* Mobile */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className={cn(buttonVariants({ variant: "outline", size: "icon" }), "lg:hidden")}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
              <nav className="flex flex-col gap-1 px-4 pb-6">
                {navigation.map((item) =>
                  item.children ? (
                    <div key={item.label} className="py-2">
                      <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link key={item.label} href={item.href} onClick={() => setOpen(false)}
                      className={cn("rounded-md px-3 py-2 text-sm font-medium hover:bg-accent", item.cta && "mt-2 bg-blue-600 text-center text-white hover:bg-blue-500")}>
                      {item.label}
                    </Link>
                  )
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}