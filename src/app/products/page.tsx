import { ProductCard } from '@/components/products/product-card';
import { ProductFilters } from '@/components/products/product-filters';
import { products } from '@/lib/mock-data';
import type { Metadata } from 'next';
import type { Product } from '@/lib/types';

export const metadata: Metadata = {
  title: 'All Products - Saram Collection',
  description: 'Explore our full collection of premium stitched and unstitched garments.',
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: {
    category?: string;
    type?: string;
    fabric?: string;
    size?: string;
  };
}) {
  const filteredProducts = products.filter((product: Product) => {
    return (
      (!searchParams?.category ||
        searchParams.category === 'all' ||
        product.category.toLowerCase() === searchParams.category.toLowerCase()) &&
      (!searchParams?.type ||
        searchParams.type === 'all' ||
        product.type.toLowerCase() === searchParams.type.toLowerCase()) &&
      (!searchParams?.fabric ||
        searchParams.fabric === 'all' ||
        product.fabric.toLowerCase() === searchParams.fabric.toLowerCase()) &&
      (!searchParams?.size ||
        searchParams.size === 'all' ||
        product.sizes.some(s => s.toLowerCase() === searchParams.size?.toLowerCase()))
    );
  });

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
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
                <p className="text-muted-foreground">No products found matching your criteria.</p>
            </div>
          )}
          {/* TODO: Add pagination */}
        </main>
      </div>
    </div>
  );
}
