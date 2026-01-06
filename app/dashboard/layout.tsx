'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Drawer, List, ListItem, ListItemButton, ListItemText, IconButton } from '@mui/material';
import { useAuthStore } from '@/app/store/authStore';
import Link from 'next/link';
import { 
  Dashboard as DashboardIcon, 
  People as PeopleIcon, 
  Inventory as InventoryIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  Close as CloseIcon
} from '@mui/icons-material';

const drawerWidth = 280;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = async () => {
    logout();
    await signOut({ redirect: false });
    router.push('/login');
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: 'Dashboard', href: '/dashboard', icon: DashboardIcon },
    { text: 'Users', href: '/dashboard/users', icon: PeopleIcon },
    { text: 'Products', href: '/dashboard/products', icon: InventoryIcon },
  ];

  const drawerContent = (
    <>
      <div className="p-4 lg:p-6">
        <div className="flex items-center justify-between mb-4 lg:mb-0">
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-white mb-1">Help Study Abroad</h1>
            <p className="text-blue-200 text-xs lg:text-sm">Admin Dashboard</p>
          </div>
          {isMobile && (
            <IconButton onClick={handleDrawerToggle} className="text-white">
              <CloseIcon />
            </IconButton>
          )}
        </div>
      </div>
      <div className="px-4 pb-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 lg:p-4 border border-white/20">
          <p className="text-xs lg:text-sm text-blue-200 mb-1">Welcome back,</p>
          <p className="text-white font-semibold text-sm lg:text-base truncate">
            {user?.firstName} {user?.lastName}
          </p>
        </div>
      </div>
      <List className="px-2 lg:px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <ListItem key={item.text} disablePadding className="mb-2">
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={() => isMobile && setMobileOpen(false)}
                className={`rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-blue-100 hover:bg-white/10'
                }`}
                sx={{
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  },
                }}
              >
                <Icon className="mr-2 lg:mr-3 text-lg lg:text-xl" />
                <ListItemText 
                  primary={item.text}
                  primaryTypographyProps={{
                    className: isActive ? 'font-semibold text-sm lg:text-base' : 'font-medium text-sm lg:text-base',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <div className="mt-auto p-2 lg:p-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-white transition-all duration-200 border border-red-400/30 hover:border-red-400/50 text-sm lg:text-base"
        >
          <LogoutIcon className="text-lg lg:text-xl" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-full w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            background: 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
            color: 'white',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: 'none',
            background: 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
            color: 'white',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
          <div className="px-4 lg:px-6 py-3 lg:py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isMobile && (
                <IconButton
                  onClick={handleDrawerToggle}
                  className="lg:hidden"
                  aria-label="open drawer"
                >
                  <MenuIcon />
                </IconButton>
              )}
              <div>
                <h2 className="text-lg lg:text-xl font-semibold text-gray-800">
                  {pathname === '/dashboard' && 'Dashboard Overview'}
                  {pathname === '/dashboard/users' && 'Users Management'}
                  {pathname === '/dashboard/products' && 'Products Management'}
                  {pathname?.startsWith('/dashboard/users/') && 'User Details'}
                  {pathname?.startsWith('/dashboard/products/') && 'Product Details'}
                </h2>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs lg:text-sm text-gray-500">Logged in as</p>
                <p className="text-xs lg:text-sm font-semibold text-gray-800 truncate max-w-[150px] lg:max-w-none">
                  {user?.firstName} {user?.lastName}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          <div className="max-w-7xl mx-auto w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
