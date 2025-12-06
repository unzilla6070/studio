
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
      <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1 border-transparent hover:border-border h-full flex flex-col">
        <CardContent className="p-0 flex flex-col flex-grow">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <Image
              src={product.image.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={product.image.imageHint}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
             <Badge variant="secondary" className="absolute top-2 right-2 sm:top-3 sm:right-3">{product.type}</Badge>
          </div>
          <div className="p-3 sm:p-4 flex flex-col flex-grow">
            <h3 className="font-semibold text-sm sm:text-base leading-snug font-headline line-clamp-2">{product.name}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">{product.fabric}</p>
            <p className="mt-2 font-semibold text-primary text-base sm:text-lg">PKR {product.price.toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
