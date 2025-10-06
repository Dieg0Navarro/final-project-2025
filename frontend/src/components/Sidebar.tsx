// in frontend/src/components/Sidebar.tsx
import Image from 'next/image';
import Link from 'next/link'; // Import the Link component
import { HomeIcon, UsersIcon, DocumentTextIcon, Cog6ToothIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

export default function Sidebar() {
  const primaryNav = [
    { name: 'General', href: '#', icon: HomeIcon, current: true },
    { name: 'Vista Usuarios', href: '#', icon: UsersIcon, current: false },
    { name: 'Reportes', href: '#', icon: DocumentTextIcon, current: false },
  ];
  const secondaryNav = [
    { name: 'Soporte', href: '#', icon: QuestionMarkCircleIcon },
    { name: 'Configuración', href: '#', icon: Cog6ToothIcon },
  ];

  return (
    <aside className="sidebar-background left-sidebar-background flex flex-col w-64 h-screen p-4 border-r border-border">
      {/* User profile at the top */}
      <div className="flex items-center h-16 shrink-0 px-2 space-x-3">
        <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center">
          <span className="text-lg font-semibold text-secondary-text">OC</span>
        </div>
        <p className="text-lg font-semibold text-primary-text">Ornella C.</p>
      </div>
      
      {/* This container will hold all nav links and allow scrolling if content overflows */}
      <div className="flex-1 overflow-y-auto mt-4">
        <nav className="space-y-2">
          <p className="px-4 py-2 text-xs font-semibold text-secondary-text">PANTALLAS</p>
          {primaryNav.map((item) => (
            <a key={item.name} href={item.href} className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${item.current ? 'bg-accent-blue text-white' : 'text-primary-text hover:bg-card'}`}>
              <item.icon className="h-6 w-6 mr-3" />
              {item.name}
            </a>
          ))}
        </nav>
        {/* MOVED: Secondary nav is now here, part of the main scrollable area */}
        <nav className="mt-6 space-y-2">
           {secondaryNav.map((item) => (
                <a key={item.name} href={item.href} className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-primary-text hover:bg-card transition-colors duration-200">
                    <item.icon className="h-6 w-6 mr-3" />
                    {item.name}
                </a>
            ))}
        </nav>
      </div>

      {/* Logo at the bottom, separate from the scrolling content AND NOW CLICKABLE */}
      <div className="flex items-center h-16 shrink-0 px-4 mt-4">
        <Link href="/" className="transition-opacity hover:opacity-80">
          <Image src="/logo.svg" alt="Anomal AI Logo" width={150} height={40} />
        </Link>
      </div>
    </aside>
  );
}