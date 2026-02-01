import Link from 'next/link';
import { Search } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center space-x-2">
              <Logo />
            </Link>
            
            <div className="hidden md:flex relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search for skills, certifications..."
                className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pl-8 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="/programs" className="transition-colors hover:text-primary">
                Programs
              </Link>
              <Link href="/teach" className="transition-colors hover:text-primary">
                Become an Expert
              </Link>
            </nav>
            
            <div className="flex items-center gap-4">
              <Link 
                href="/auth/login" 
                className="text-sm font-medium hover:text-primary"
              >
                Sign In
              </Link>
              <Link 
                href="/auth/register" 
                className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background shadow hover:bg-foreground/90"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
