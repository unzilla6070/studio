import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { orders } from '@/lib/mock-data';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'My Orders - Saram Collection',
    description: 'Track your order history.',
};

export default function MyOrdersPage() {
    const userOrders = orders.filter(o => o.userId === '1' || o.userId === '2');
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">My Orders</CardTitle>
        <CardDescription>
          Here's a list of your past and current orders.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Production Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {userOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.createdAt.toLocaleDateString()}</TableCell>
                <TableCell>PKR {order.total.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>{order.status}</Badge>
                </TableCell>
                <TableCell>
                  {order.productionStatus ? (
                    <Badge variant="outline">{order.productionStatus}</Badge>
                  ) : (
                    'N/A'
                  )}
                </TableCell>
                <TableCell>
                    <Button asChild variant="ghost" size="sm">
                        <Link href="#">View Details</Link>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
