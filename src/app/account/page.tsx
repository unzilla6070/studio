
'use client';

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
import { useUser } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function AccountPage() {
  const { user, loading } = useUser();

  if (loading) {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="space-y-8">
                <div>
                    <Skeleton className="h-10 w-full max-w-sm" />
                    <Skeleton className="h-4 w-full max-w-xs mt-2" />
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-8 w-3/4" />
                            <Skeleton className="h-4 w-1/2 mt-2" />
                        </CardHeader>
                        <CardContent>
                             <div className="space-y-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                            <Skeleton className="h-10 w-36 mt-4" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-8 w-3/4" />
                            <Skeleton className="h-4 w-1/2 mt-2" />
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                            <Skeleton className="h-10 w-40 mt-4" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline">Welcome back, {user?.displayName || 'Valued Customer'}!</h1>
        <p className="text-muted-foreground">Here's a quick overview of your account.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl md:text-2xl">Recent Orders</CardTitle>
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
            <CardTitle className="font-headline text-xl md:text-2xl">Measurement Profiles</CardTitle>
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
