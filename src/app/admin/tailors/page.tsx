import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Scissors } from 'lucide-react';

export default function AdminTailorsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Scissors /> Tailor Management
        </CardTitle>
        <CardDescription>
          Assign orders and manage tailor profiles.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">This feature is under construction.</p>
            <p className="mt-2">Soon you'll be able to manage tailors, assign orders, and track production status here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
