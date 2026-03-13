"use client";

import Link from "next/link";
import { Search, User, ShoppingBag, Menu, LogOut, Home, Sparkles, SearchCheck } from "lucide-react";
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
    <header className="fixed top-0 z-[100] w-full bg-background/40 backdrop-blur-xl border-b border-primary/20">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-2xl font-headline tracking-[0.3em] text-secondary uppercase font-bold">
            Maroma
          </Link>
          
          <nav className="hidden lg:flex items-center gap-8 text-[10px] font-bold tracking-[0.3em] uppercase text-secondary/70">
            <Link href="/perfumes" className="hover:text-primary transition-colors hover:bg-transparent flex items-center gap-2">
              <SearchCheck className="w-3 h-3" />
              Find Your Fragrance
            </Link>
            <Link href="/signature" className="hover:text-primary transition-colors hover:bg-transparent flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              Create Your Signature Fragrance
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="flex items-center gap-2 uppercase tracking-[0.2em] text-[10px] font-bold text-secondary/60 hover:text-primary hover:bg-transparent transition-colors">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Button>
          </Link>
          
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex text-secondary/60 hover:text-primary hover:bg-transparent transition-colors">
            <Search className="w-5 h-5" />
          </Button>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon" className={`hidden sm:inline-flex hover:bg-transparent transition-colors ${user ? 'text-primary' : 'text-secondary/60 hover:text-primary'}`}>
              <User className="w-5 h-5" />
            </Button>
          </Link>
          
          {user && (
             <Button variant="ghost" size="icon" onClick={handleLogout} className="hidden sm:inline-flex text-secondary/60 hover:text-destructive hover:bg-transparent transition-colors">
               <LogOut className="w-5 h-5" />
             </Button>
          )}
          
          <Button variant="ghost" size="icon" className="text-secondary/60 hover:text-primary hover:bg-transparent transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="lg:hidden text-secondary hover:bg-transparent transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-primary/20 p-8 flex flex-col gap-6 text-center uppercase tracking-[0.3em] text-[10px] font-bold text-secondary animate-in slide-in-from-top-4 duration-300">
          <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/perfumes" onClick={() => setIsMenuOpen(false)}>Find Your Fragrance</Link>
          <Link href="/signature" onClick={() => setIsMenuOpen(false)}>Create Your Signature Fragrance</Link>
          {user && <button onClick={handleLogout} className="text-destructive py-2">Logout</button>}
        </div>
      )}
    </header>
  );
}
