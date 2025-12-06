import Link from 'next/link';
import { Package, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-2xl text-primary">
                Saram
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium stitched and unstitched garments for men and women.
            </p>
          </div>
          <div>
            <h3 className="font-semibold font-headline tracking-wider uppercase">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="/products?category=Men" className="hover:text-primary transition-colors">Men's Collection</Link></li>
              <li><Link href="/products?category=Women" className="hover:text-primary transition-colors">Women's Collection</Link></li>
              <li><Link href="/products?type=Unstitched" className="hover:text-primary transition-colors">Unstitched</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline tracking-wider uppercase">Account</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-primary transition-colors">Login/Register</Link></li>
              <li><Link href="/account" className="hover:text-primary transition-colors">My Account</Link></li>
              <li><Link href="/account/orders" className="hover:text-primary transition-colors">Order Tracking</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline tracking-wider uppercase">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 text-primary shrink-0" />
                <a href="tel:+923222189550" className="hover:text-primary transition-colors">+92-322-2189550</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 text-primary shrink-0" />
                <a href="mailto:collectionsaram@gmail.com" className="hover:text-primary transition-colors">collectionsaram@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Saram Collection. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">
            Designed with <span className="text-red-500">❤</span> by an expert UX designer.
          </p>
        </div>
      </div>
    </footer>
  );
}
