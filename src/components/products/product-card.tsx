import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1 border-transparent hover:border-border">
        <CardContent className="p-0">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <Image
              src={product.image.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={product.image.imageHint}
            />
             <Badge variant="secondary" className="absolute top-3 right-3">{product.type}</Badge>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-lg truncate font-headline">{product.name}</h3>
            <p className="text-sm text-muted-foreground">{product.fabric}</p>
            <p className="mt-2 font-semibold text-primary">PKR {product.price.toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
