
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/product-card';
import { featuredProducts } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Scissors } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground p-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Elegance, Redefined.
          </h1>
          <p className="mt-4 max-w-2xl text-base md:text-xl">
            Discover the Saram Collection: premium garments crafted with passion,
            available stitched or unstitched to your exact preference.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/products">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              Featured Collection
            </h2>
            <p className="text-muted-foreground mt-2">
              Handpicked styles from our latest arrivals.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-12 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              Your Style, Your Fit: E-Stitching
            </h2>
            <p className="mt-4 text-muted-foreground text-base md:text-lg">
              Experience the luxury of custom tailoring from the comfort of your
              home. Our E-Stitching service allows you to provide your exact
              measurements and choose from a variety of styles.
            </p>
            <ul className="mt-6 space-y-4 text-foreground">
              <li className="flex items-start gap-3">
                <Scissors className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <span>Select your garment and opt for E-Stitching.</span>
              </li>
              <li className="flex items-start gap-3">
                <Scissors className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <span>Provide your measurements and customization details.</span>
              </li>
              <li className="flex items-start gap-3">
                <Scissors className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <span>Our expert tailors will craft it to perfection.</span>
              </li>
            </ul>
            <Button asChild className="mt-8" variant="outline">
              <Link href="/products">
                Explore E-Stitching
              </Link>
            </Button>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
               <Image
                src="https://picsum.photos/seed/sewing/600/600"
                alt="E-stitching process"
                fill
                className="object-cover"
                data-ai-hint="tailoring sewing"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
