
"use client";

import Link from "next/link";
import { Search, User, ShoppingBag, Menu, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          <Link href="/" className="text-2xl font-headline tracking-widest text-primary uppercase">
            Maroma
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium tracking-widest uppercase">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-2">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <Link href="/perfumes" className="hover:text-primary transition-colors">Discovery</Link>
            <Link href="/profile" className="hover:text-primary transition-colors">Your DNA</Link>
            <Link href="/recommendations" className="hover:text-primary transition-colors">Recommendations</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2 uppercase tracking-widest text-[10px] font-bold text-muted-foreground hover:text-primary">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Button>
          </Link>
          
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
            <Search className="w-5 h-5" />
          </Button>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon" className={`hidden sm:inline-flex ${user ? 'text-primary' : ''}`}>
              <User className="w-5 h-5" />
            </Button>
          </Link>
          
          {user && (
             <Button variant="ghost" size="icon" onClick={handleLogout} className="hidden sm:inline-flex text-muted-foreground hover:text-destructive">
               <LogOut className="w-5 h-5" />
             </Button>
          )}
          
          <Button variant="ghost" size="icon">
            <ShoppingBag className="w-5 h-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b p-4 flex flex-col gap-4 text-center uppercase tracking-widest text-sm font-medium animate-in slide-in-from-top-4 duration-300">
          <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/perfumes" onClick={() => setIsMenuOpen(false)}>Discovery</Link>
          <Link href="/profile" onClick={() => setIsMenuOpen(false)}>Your DNA</Link>
          <Link href="/recommendations" onClick={() => setIsMenuOpen(false)}>Recommendations</Link>
          {user && <button onClick={handleLogout} className="text-secondary py-2">Logout</button>}
        </div>
      )}
    </header>
  );
}
