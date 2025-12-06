import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Checkout - Saram Collection',
    description: 'Securely complete your purchase.',
};

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-12 min-h-[60vh] flex items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center justify-center gap-2">
            <Lock /> Secure Checkout
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Our checkout is currently under construction.
          </p>
          <p>We are working hard to bring you a seamless and secure payment experience with Stripe, including credit card and Apple Pay options.</p>
          <Button asChild variant="outline">
            <Link href="/products">Back to Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
