
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCart } from '@/context/cart-context';
import { Trash, ShoppingCart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cartItems, removeFromCart, cartCount } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = cartItems.length > 0 ? 500 : 0; // Example shipping cost
  const total = subtotal + shipping;

  if (cartCount === 0) {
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
                <Button asChild>
                    <Link href="/products">Continue Shopping</Link>
                </Button>
            </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-bold font-headline mb-8">Your Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
            <Card>
                <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[40%] sm:w-auto">Product</TableHead>
                            <TableHead className="hidden sm:table-cell">Price</TableHead>
                            <TableHead>Qty</TableHead>
                            <TableHead className="hidden sm:table-cell">Total</TableHead>
                            <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cartItems.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>
                                    <div className="flex items-center gap-2 sm:gap-4">
                                        <Image
                                            src={item.product.image.imageUrl}
                                            alt={item.product.name}
                                            width={64}
                                            height={85}
                                            className="rounded-md object-cover w-16 h-auto sm:w-20"
                                        />
                                        <div>
                                            <p className="font-medium text-sm sm:text-base">{item.product.name}</p>
                                            <p className="text-xs sm:text-sm text-muted-foreground">{item.product.fabric}</p>
                                            {item.stitchingDetails && <p className="text-xs sm:text-sm text-muted-foreground">With E-Stitching</p>}
                                            <p className="sm:hidden mt-1 font-semibold">PKR {item.product.price.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">PKR {item.product.price.toLocaleString()}</TableCell>
                                <TableCell>{item.quantity}</TableCell>
                                <TableCell className="hidden sm:table-cell">PKR {(item.product.price * item.quantity).toLocaleString()}</TableCell>
                                <TableCell>
                                    <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                                        <Trash className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>PKR {shipping.toLocaleString()}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>PKR {total.toLocaleString()}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
