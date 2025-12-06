
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { measurementProfiles } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Measurement Profiles - Saram Collection',
    description: 'Manage your saved measurements for easy E-Stitching.',
};

export default function MeasurementsPage() {
    const userProfiles = measurementProfiles.filter(p => p.userId === '1');
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl md:text-3xl">Measurement Profiles</CardTitle>
          <CardDescription>
            Manage your saved measurements for a seamless E-Stitching experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {userProfiles.map((profile, index) => (
                <div key={profile.id}>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-lg">{profile.name}</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1 text-sm text-muted-foreground mt-2">
                                <p>Chest: {profile.measurements.chest}"</p>
                                <p>Waist: {profile.measurements.waist}"</p>
                                <p>Hips: {profile.measurements.hips}"</p>
                                <p>Sleeve: {profile.measurements.sleeveLength}"</p>
                                <p>Length: {profile.measurements.shirtLength}"</p>
                            </div>
                        </div>
                        <div className='flex gap-2'>
                            <Button variant="ghost" size="icon"><Edit className='h-4 w-4' /></Button>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash className='h-4 w-4' /></Button>
                        </div>
                    </div>
                    {index < userProfiles.length - 1 && <Separator className="my-6" />}
                </div>
            ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-xl md:text-2xl flex items-center gap-2"><PlusCircle className="h-6 w-6"/> Add New Profile</CardTitle>
            <CardDescription>
                Save a new set of measurements for future use.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="profile-name">Profile Name</Label>
                <Input id="profile-name" placeholder="e.g., Casual Fit" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="chest">Chest (in)</Label>
                    <Input id="chest" placeholder="36" type="number" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="waist">Waist (in)</Label>
                    <Input id="waist" placeholder="30" type="number" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="hips">Hips (in)</Label>
                    <Input id="hips" placeholder="40" type="number" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sleeve-length">Sleeve Length (in)</Label>
                    <Input id="sleeve-length" placeholder="22" type="number" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="shirt-length">Shirt Length (in)</Label>
                    <Input id="shirt-length" placeholder="42" type="number" />
                </div>
            </div>
        </CardContent>
        <CardFooter>
            <Button>Save Profile</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
