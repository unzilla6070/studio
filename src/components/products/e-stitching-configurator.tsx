'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Product, MeasurementProfile } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/context/cart-context';
import { ShoppingCart, Scissors } from 'lucide-react';

type EStitchingConfiguratorProps = {
  product: Product;
  measurementProfiles: MeasurementProfile[];
};

export function EStitchingConfigurator({ product, measurementProfiles }: EStitchingConfiguratorProps) {
  const { addToCart } = useCart();
  const [stitchingType, setStitchingType] = useState<'standard' | 'custom' | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [customMeasurements, setCustomMeasurements] = useState({
    chest: '',
    waist: '',
    sleeveLength: '',
    shirtLength: ''
  });
  const [sleeveStyle, setSleeveStyle] = useState<string>('full');
  const [notes, setNotes] = useState<string>('');

  const handleAddToCart = (withStitching: boolean) => {
    if (withStitching) {
        const stitchingDetails = {
            type: stitchingType!,
            profileId: stitchingType === 'standard' ? selectedProfile : undefined,
            measurements: stitchingType === 'custom' ? customMeasurements : undefined,
            sleeveStyle,
            notes,
        };
        addToCart(product, 1, stitchingDetails);

    } else {
        addToCart(product, 1);
    }
  };

  const handleMeasurementChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomMeasurements({
      ...customMeasurements,
      [e.target.name]: e.target.value
    });
  };

  const isStitchingConfigured = stitchingType === 'custom' || (stitchingType === 'standard' && selectedProfile);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Make it Yours</CardTitle>
        <CardDescription>
          Buy the fabric as is, or request our premium E-Stitching service.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy-only">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy-only">
              Buy Fabric Only
            </TabsTrigger>
            <TabsTrigger value="e-stitching" disabled={product.type === 'Stitched'}>
              E-Stitching
            </TabsTrigger>
          </TabsList>
          <TabsContent value="buy-only" className="pt-4">
            <p className="text-sm text-muted-foreground mb-4">
              Get the high-quality unstitched fabric and create your own masterpiece.
            </p>
            <Button className="w-full" onClick={() => handleAddToCart(false)}>
              <ShoppingCart className="mr-2 h-4 w-4" /> Buy Fabric Only
            </Button>
          </TabsContent>
          <TabsContent value="e-stitching" className="pt-4">
            <div className="space-y-6">
                <div>
                    <Label className='font-semibold'>Measurement Type</Label>
                    <RadioGroup onValueChange={(value) => setStitchingType(value as any)} className="mt-2 grid grid-cols-2 gap-4">
                        <div>
                            <RadioGroupItem value="standard" id="standard" className="peer sr-only" />
                            <Label htmlFor="standard" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                Use Profile
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="custom" id="custom" className="peer sr-only" />
                            <Label htmlFor="custom" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                Custom Input
                            </Label>
                        </div>
                    </RadioGroup>
                </div>

              {stitchingType === 'standard' && (
                <div className="space-y-2">
                  <Label htmlFor="measurement-profile">Select Measurement Profile</Label>
                  <Select onValueChange={setSelectedProfile}>
                    <SelectTrigger id="measurement-profile">
                      <SelectValue placeholder="Choose a profile" />
                    </SelectTrigger>
                    <SelectContent>
                      {measurementProfiles.map((profile) => (
                        <SelectItem key={profile.id} value={profile.id}>
                          {profile.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {stitchingType === 'custom' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="chest">Chest (in)</Label>
                    <Input id="chest" name="chest" placeholder="e.g., 36" type="number" value={customMeasurements.chest} onChange={handleMeasurementChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="waist">Waist (in)</Label>
                    <Input id="waist" name="waist" placeholder="e.g., 30" type="number" value={customMeasurements.waist} onChange={handleMeasurementChange} />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="sleeveLength">Sleeve Length (in)</Label>
                    <Input id="sleeveLength" name="sleeveLength" placeholder="e.g., 22" type="number" value={customMeasurements.sleeveLength} onChange={handleMeasurementChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="shirtLength">Shirt Length (in)</Label>
                    <Input id="shirtLength" name="shirtLength" placeholder="e.g., 42" type="number" value={customMeasurements.shirtLength} onChange={handleMeasurementChange} />
                  </div>
                </div>
              )}
                
              {stitchingType && (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="sleeve-style">Sleeve Style</Label>
                        <Select defaultValue="full" onValueChange={setSleeveStyle}>
                        <SelectTrigger id="sleeve-style">
                            <SelectValue placeholder="Select style" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="full">Full Sleeves</SelectItem>
                            <SelectItem value="half">Half Sleeves</SelectItem>
                            <SelectItem value="sleeveless">Sleeveless</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Custom Notes</Label>
                        <Textarea id="notes" placeholder="Any special instructions for the tailor?" value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>
                </>
              )}

              <Button className="w-full" onClick={() => handleAddToCart(true)} disabled={!isStitchingConfigured}>
                <Scissors className="mr-2 h-4 w-4" /> Request Stitching
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
