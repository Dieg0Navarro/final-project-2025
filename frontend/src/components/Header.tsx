// in frontend/src/components/Header.tsx
import { MagnifyingGlassIcon, BellIcon, SunIcon, MoonIcon, UserCircleIcon } from '@heroicons/react/24/outline';

export default function Header() {
  return (
    <header className="h-20 shrink-0 flex items-center justify-between px-6 border-b border-border">
      {/* Left side: Breadcrumbs */}
      <div>
        <p className="text-xs text-secondary-text">Pantallas</p>
        <h1 className="text-lg font-semibold text-primary-text">General</h1>
      </div>

      {/* Right side: Search and Icons */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <MagnifyingGlassIcon className="h-5 w-5 text-secondary-text absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search..."
            className="bg-card border border-border rounded-md pl-10 pr-4 py-1.5 text-sm text-primary-text placeholder:text-secondary-text focus:outline-none focus:ring-1 focus:ring-accent-blue"
          />
        </div>
        <button className="p-2 rounded-full text-secondary-text hover:bg-card hover:text-primary-text transition-colors">
          <BellIcon className="h-6 w-6" />
        </button>
        <button className="p-2 rounded-full text-secondary-text hover:bg-card hover:text-primary-text transition-colors">
          <SunIcon className="h-6 w-6" />
        </button>
        <button className="p-2 rounded-full text-secondary-text hover:bg-card hover:text-primary-text transition-colors">
          <UserCircleIcon className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}