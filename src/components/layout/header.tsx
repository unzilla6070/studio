
'use client';

import Link from 'next/link';
import {
  Menu,
  Phone,
  Mail,
  ShoppingCart,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { Separator } from '../ui/separator';
import { useCart } from '@/context/cart-context';
import { Badge } from '../ui/badge';
import Image from 'next/image';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'All Products' },
  { href: '/products?category=Men', label: 'Men' },
  { href: '/products?category=Women', label: 'Women' },
];

export function Header() {
  const isMobile = useIsMobile();
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="bg-primary text-primary-foreground py-2 text-xs sm:text-sm">
        <div className="container mx-auto px-4 flex justify-center md:justify-end items-center gap-4">
          <a
            href="tel:+923222189550"
            className="flex items-center gap-2 hover:underline"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden md:inline">+92-322-2189550</span>
          </a>
          <a
            href="mailto:collectionsaram@gmail.com"
            className="flex items-center gap-2 hover:underline"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden md:inline">collectionsaram@gmail.com</span>
          </a>
        </div>
      </div>
      <div className="container mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="mr-6 flex items-center space-x-2">
           <span className="font-bold font-headline text-xl sm:text-2xl">Saram Collection</span>
        </Link>
        {isMobile ? (
          <MobileNav cartCount={cartCount} />
        ) : (
          <>
            <nav className="flex items-center gap-6 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2 md:gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/cart" className="relative">
                  {cartCount > 0 && <Badge className="absolute -right-2 -top-2 h-5 w-5 justify-center p-0">{cartCount}</Badge>}
                  <ShoppingCart className="h-5 w-5" />
                  <span className="sr-only">Shopping Cart</span>
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/login">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Login</span>
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

function MobileNav({ cartCount }: { cartCount: number }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/cart" className="relative">
                  {cartCount > 0 && <Badge className="absolute -right-2 -top-2 h-5 w-5 justify-center p-0">{cartCount}</Badge>}
                  <ShoppingCart className="h-5 w-5" />
                  <span className="sr-only">Shopping Cart</span>
                </Link>
            </Button>
            <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
            </Button>
        </div>
      </SheetTrigger>
      <SheetContent side="left" className="w-full max-w-sm">
        <div className="flex flex-col h-full">
          <div className="p-4">
            <Link href="/" className="flex items-center space-x-2">
                <span className="font-bold font-headline text-xl">Saram Collection</span>
            </Link>
          </div>
          <Separator />
          <nav className="flex flex-col items-start gap-4 p-4 text-lg">
            {navLinks.map((link) => (
              <SheetClose asChild key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-foreground/80 text-foreground/60 w-full"
                >
                  {link.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
          <Separator />
          <div className="p-4 mt-auto">
             <SheetClose asChild>
                 <Button variant="outline" asChild className="w-full">
                    <Link href="/login">
                      <User className="h-5 w-5 mr-2" />
                      Login / My Account
                    </Link>
                </Button>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
