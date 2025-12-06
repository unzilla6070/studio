
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products, measurementProfiles } from '@/lib/mock-data';
import { EStitchingConfigurator } from '@/components/products/e-stitching-configurator';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - Saram Collection`,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="md:sticky md:top-24 h-max">
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={product.image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={product.image.imageHint}
            />
          </div>
        </div>
        <div>
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mt-2 font-headline text-foreground">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold text-primary mt-4">
            PKR {product.price.toLocaleString()}
          </p>
          <Separator className="my-6" />
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
          <div className="mt-6 space-y-2 text-sm">
             <p><span className="font-semibold text-foreground">Fabric:</span> {product.fabric}</p>
             <p><span className="font-semibold text-foreground">Type:</span> {product.type}</p>
             <p><span className="font-semibold text-foreground">Colors:</span> {product.colors.join(', ')}</p>
             <p><span className="font-semibold text-foreground">Sizes:</span> {product.sizes.join(', ')}</p>
          </div>
          
          <div className="mt-8">
            <EStitchingConfigurator product={product} measurementProfiles={measurementProfiles.filter(p => p.userId === '1')} />
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return products.map((product) => ({
      id: product.id,
    }));
}
