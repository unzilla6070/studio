import { ProductCard } from '@/components/products/product-card';
import { ProductFilters } from '@/components/products/product-filters';
import { products } from '@/lib/mock-data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Products - Saram Collection',
  description: 'Explore our full collection of premium stitched and unstitched garments.',
};

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-foreground">
          Our Collection
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Discover exquisite designs and premium fabrics. Filter by your preferences to find your perfect outfit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <ProductFilters />
        </aside>
        <main className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {/* TODO: Add pagination */}
        </main>
      </div>
    </div>
  );
}
