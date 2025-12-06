
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const productSchema = z.object({
    name: z.string().min(3, { message: 'Product name must be at least 3 characters.' }),
    description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
    price: z.coerce.number().positive({ message: 'Price must be a positive number.' }),
    category: z.enum(['Men', 'Women']),
    type: z.enum(['Stitched', 'Unstitched']),
    fabric: z.string().min(2, { message: 'Fabric type is required.' }),
    colors: z.string().min(3, { message: 'Please enter at least one color.' }),
    sizes: z.string().min(1, { message: 'Please enter at least one size.' }),
    imageUrl: z.string().url({ message: 'Please enter a valid image URL.' }),
    imageHint: z.string().min(2, { message: 'Image hint is required.' }),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function NewProductPage() {
    const { toast } = useToast();
    const router = useRouter();
    const form = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: '',
            description: '',
            price: 0,
            category: 'Women',
            type: 'Unstitched',
            fabric: '',
            colors: '',
            sizes: '',
            imageUrl: '',
            imageHint: '',
        },
    });

    const imageUrl = form.watch('imageUrl');

    const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
        // TODO: Implement Firestore logic to save the product
        console.log(data);
        toast({
            title: 'Product Created (Simulated)',
            description: `${data.name} has been added to the catalog.`,
        });
        // In a real scenario, you'd get the new product ID and redirect to its edit page
        // For now, we'll just go back to the product list
        router.push('/admin/products');
    };
    
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Product Details</CardTitle>
                        <CardDescription>Enter the main details for your new product.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Product Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Azure Dream Lawn Suit" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Describe the product..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price (PKR)</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="4500" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Media</CardTitle>
                        <CardDescription>Provide image details for the product.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image URL</FormLabel>
                                    <FormControl>
                                        <Input placeholder="https://images.unsplash.com/..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="imageHint"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image Hint</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., teal fabric" {...field} />
                                    </FormControl>
                                     <p className="text-sm text-muted-foreground">One or two keywords for AI image search.</p>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {imageUrl && (
                            <div className="mt-4">
                                <Label>Image Preview</Label>
                                <div className="mt-2 relative aspect-[3/4] w-full max-w-sm mx-auto rounded-lg overflow-hidden border">
                                    <Image 
                                        src={imageUrl} 
                                        alt="Product image preview" 
                                        fill 
                                        className="object-cover"
                                        onError={(e) => {
                                            // You can add a placeholder image or hide the preview on error
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">Organization</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Women">Women</SelectItem>
                                            <SelectItem value="Men">Men</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Unstitched">Unstitched</SelectItem>
                                            <SelectItem value="Stitched">Stitched</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="fabric"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Fabric</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Lawn" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="colors"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Colors</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Teal, Blue" {...field} />
                                    </FormControl>
                                    <p className="text-sm text-muted-foreground">Comma-separated values.</p>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="sizes"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Sizes</FormLabel>
                                    <FormControl>
                                        <Input placeholder="S, M, L or Free Size" {...field} />
                                    </FormControl>
                                    <p className="text-sm text-muted-foreground">Comma-separated values.</p>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit">Save Product</Button>
                </div>
            </div>
        </div>
      </form>
    </Form>
  );
}
