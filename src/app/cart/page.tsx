import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Shopping Cart - Saram Collection',
    description: 'Review items in your shopping cart.',
};

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-12 min-h-[60vh] flex items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center justify-center gap-2">
                <ShoppingCart /> Your Cart
            </CardTitle>
        </CardHeader>
        <CardContent className='space-y-4'>
            <p className="text-muted-foreground">
                Your shopping cart is currently empty.
            </p>
            <p>This page is under construction. Soon you'll be able to review and manage the items you've added.</p>
            <Button asChild>
                <Link href="/products">Continue Shopping</Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
