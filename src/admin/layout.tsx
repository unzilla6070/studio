'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  Scissors,
  LogOut,
  ShieldAlert,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useDoc, useMemoFirebase } from '@/firebase';
import { logout } from '@/firebase/auth/auth-provider';
import type { User as AppUser } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

const adminNavLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/tailors', label: 'Tailors', icon: Scissors },
];

function AdminProtectionLayer({ children }: { children: React.ReactNode }) {
    const { user, loading: authLoading } = useUser();
    const router = useRouter();
    const { toast } = useToast();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return doc(firestore, `users/${user.uid}`);
    }, [user, firestore]);

    const { data: userProfile, loading: profileLoading } = useDoc<AppUser>(userDocRef);
    
    useEffect(() => {
        const isLoading = authLoading || (user && profileLoading);
        if (isLoading) return;

        if (!user) {
            toast({
                title: 'Access Denied',
                description: 'You must be logged in to view the admin dashboard.',
                variant: 'destructive',
            });
            router.replace('/login');
            return;
        }

        if (userProfile?.role !== 'Admin') {
            toast({
                title: 'Permission Denied',
                description: 'You do not have permission to access the admin dashboard.',
                variant: 'destructive',
            });
             router.replace('/account');
        }

    }, [user, userProfile, authLoading, profileLoading, router, toast]);

    // While loading, show a skeleton UI.
    if (authLoading || (user && profileLoading)) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                    </div>
                </div>
            </div>
        )
    }

    // If user is not logged in or not an admin, render null to prevent flicker.
    if (!user || userProfile?.role !== 'Admin') {
        return null;
    }

    // If user is an admin, render the admin layout.
    return <>{children}</>;
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
      if (!user || !firestore) return null;
      return doc(firestore, `users/${user.uid}`);
  }, [user, firestore]);
  
  const { data: userProfile, loading: profileLoading } = useDoc<AppUser>(userDocRef);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  }

  const isLoading = authLoading || (user && profileLoading);

  return (
    <AdminProtectionLayer>
      <SidebarProvider>
        <div className="flex min-h-screen">
          <Sidebar collapsible="icon">
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2">
                 <Image src="/logo.png" alt="Saram Collection Logo" width={150} height={50} className="group-data-[collapsible=icon]:hidden"/>
                 <Image src="/logo-icon.png" alt="Saram Collection Logo" width={32} height={32} className="hidden group-data-[collapsible=icon]:block"/>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                {adminNavLinks.map((link) => (
                  <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith(link.href)}
                      tooltip={{ children: link.label }}
                    >
                      <Link href={link.href}>
                        <link.icon />
                        <span>{link.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip={{ children: 'Logout' }} onClick={handleLogout}>
                    <LogOut />
                    <span>Logout</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:justify-center">
                    <Avatar className="h-8 w-8">
                       { isLoading ? <Skeleton className='h-8 w-8 rounded-full' /> : 
                       <>
                        <AvatarImage src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/100/100`} />
                        <AvatarFallback>{userProfile?.name?.charAt(0) || 'A'}</AvatarFallback>
                       </>
                       }
                    </Avatar>
                    <div className="group-data-[collapsible=icon]:hidden">
                      {isLoading ? 
                        <div className='space-y-1'>
                          <Skeleton className='h-4 w-24' />
                          <Skeleton className='h-3 w-32' />
                        </div> :
                        <>
                          <p className="font-semibold text-sm">{userProfile?.name}</p>
                          <p className="text-xs text-sidebar-foreground/70">
                            {user?.email}
                          </p>
                        </>
                      }
                    </div>
                  </div>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <div className="flex-1">
            <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
              <SidebarTrigger className="md:hidden"/>
              <h1 className="text-2xl font-headline font-semibold">
                  {adminNavLinks.find(link => pathname.startsWith(link.href))?.label || 'Admin'}
              </h1>
            </header>
            <SidebarInset>
              <div className="p-4 sm:p-6">{children}</div>
            </SidebarInset>
          </div>
        </div>
      </SidebarProvider>
    </AdminProtectionLayer>
  );
}
