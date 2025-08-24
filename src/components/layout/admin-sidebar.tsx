'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Briefcase, LayoutDashboard, MessageSquare, Lightbulb, LogOut, PanelLeft } from 'lucide-react';
import { logout } from '@/lib/actions';
import { useSidebar } from '@/components/ui/sidebar';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/suggestions', label: 'AI Suggestions', icon: Lightbulb },
  { href: '/admin/queries', label: 'Contact Queries', icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { toggleSidebar, state } = useSidebar();

  return (
    <div className="flex h-full flex-col">
       <div className="flex h-14 items-center justify-between border-b px-4">
        <Link href="/admin" className="flex items-center gap-2 font-semibold">
          <Briefcase className="h-6 w-6 text-primary" />
          <span className={cn(state === 'collapsed' && 'hidden')}>JobPulse</span>
        </Link>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
            <PanelLeft className="h-6 w-6" />
            <span className="sr-only">Toggle Sidebar</span>
        </Button>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-4">
        {navItems.map((item) => (
          <Button
            key={item.href}
            variant={pathname === item.href ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            asChild
          >
            <Link href={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              <span className={cn(state === 'collapsed' && 'hidden')}>{item.label}</span>
            </Link>
          </Button>
        ))}
      </nav>

      <div className="mt-auto border-t p-4">
        <form action={logout}>
            <Button variant="ghost" className="w-full justify-start">
              <LogOut className="mr-2 h-4 w-4" />
              <span className={cn(state === 'collapsed' && 'hidden')}>Logout</span>
            </Button>
        </form>
      </div>
    </div>
  );
}
