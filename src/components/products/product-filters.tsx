'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

export function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === 'all') {
        params.delete(name);
      } else {
        params.set(name, value);
      }
      return params.toString();
    },
    [searchParams]
  );
  
  const handleFilterChange = (filterName: string) => (value: string) => {
    router.push(pathname + '?' + createQueryString(filterName, value));
  };

  const resetFilters = () => {
    router.push(pathname);
  }

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select onValueChange={handleFilterChange('category')} value={searchParams.get('category') || 'all'}>
            <SelectTrigger id="category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Men">Men</SelectItem>
              <SelectItem value="Women">Women</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select onValueChange={handleFilterChange('type')} value={searchParams.get('type') || 'all'}>
            <SelectTrigger id="type">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Stitched">Stitched</SelectItem>
              <SelectItem value="Unstitched">Unstitched</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fabric">Fabric</Label>
          <Select onValueChange={handleFilterChange('fabric')} value={searchParams.get('fabric') || 'all'}>
            <SelectTrigger id="fabric">
              <SelectValue placeholder="All Fabrics" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Fabrics</SelectItem>
              <SelectItem value="Lawn">Lawn</SelectItem>
              <SelectItem value="Cotton">Cotton</SelectItem>
              <SelectItem value="Karandi">Karandi</SelectItem>
              <SelectItem value="Jamawar">Jamawar</SelectItem>
              <SelectItem value="Chiffon">Chiffon</SelectItem>
              <SelectItem value="Raw Silk">Raw Silk</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="size">Size</Label>
          <Select onValueChange={handleFilterChange('size')} value={searchParams.get('size') || 'all'}>
            <SelectTrigger id="size">
              <SelectValue placeholder="All Sizes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sizes</SelectItem>
              <SelectItem value="S">Small</SelectItem>
              <SelectItem value="M">Medium</SelectItem>
              <SelectItem value="L">Large</SelectItem>
              <SelectItem value="XL">Extra Large</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex flex-col gap-2">
            <Button variant="ghost" onClick={resetFilters}>Reset</Button>
        </div>
      </CardContent>
    </Card>
  );
}
