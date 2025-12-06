import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'My Account - Saram Collection',
    description: 'Manage your orders, measurements, and profile.',
};

export default function AccountPage() {
  const userName = 'Zainab Ahmed'; // Mock user name

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {userName}!</h1>
        <p className="text-muted-foreground">Here's a quick overview of your account.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Recent Orders</CardTitle>
            <CardDescription>
              Check the status of your latest purchases.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Mock content */}
            <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Order #ORD-001 - In Production</li>
                <li>Order #ORD-003 - Pending</li>
            </ul>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/account/orders">View All Orders <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Measurement Profiles</CardTitle>
            <CardDescription>
              Manage your saved measurements for faster checkout.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Mock content */}
            <ul className="space-y-2 text-sm text-muted-foreground">
                <li>My Standard Fit</li>
                <li>Formal Fit</li>
            </ul>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/account/measurements">Manage Profiles <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
