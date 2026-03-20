
"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Menu, LogOut, Settings, ImageIcon, User, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { signOut } from "firebase/auth";
import { doc } from "firebase/firestore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();

  const profileRef = useMemoFirebase(() => 
    user ? doc(db, 'users', user.uid) : null
  , [db, user]);
  
  const { data: profile } = useDoc(profileRef);
  
  const isAdmin = profile?.role === 'admin' || user?.email === 'indispirit@gmail.com';

  const handleLogout = () => {
    signOut(auth);
  };

  const WORD_LOGO = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Maroma%20Logo%2FMaroma%20WORD%20only%202025-01.png?alt=media&token=8ef775b6-650d-49d5-92d5-c76b3ee99e6b";
  const EMBLEM_LOGO = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Maroma%20Logo%2FLOGO%20only%20NEW%20TRANS%202025.png?alt=media&token=8e61bd32-9371-47aa-ad9e-fd22aea3413d";

  return (
    <header className="fixed top-0 z-[100] w-full bg-background/60 backdrop-blur-2xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between relative">
        
        {/* Left Section: Logo */}
        <Link href="/" className="flex items-center gap-2 group z-10">
          <div className="relative w-5 h-5 md:w-7 md:h-7">
            <Image 
              src={EMBLEM_LOGO} 
              alt="Maroma Emblem"
              fill
              sizes="(max-width: 768px) 20px, 28px"
              className="object-contain"
              priority
            />
          </div>
          <div className="relative w-18 h-4 md:w-24 md:h-6">
            <Image 
              src={WORD_LOGO} 
              alt="Maroma"
              fill
              sizes="(max-width: 768px) 72px, 96px"
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Center Section: Navigation */}
        <nav className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2 text-[11px] font-medium tracking-[0.4em] uppercase text-secondary">
          <Link href="/profile" className="hover:text-primary transition-colors whitespace-nowrap">
            Intuition Selector
          </Link>
          <Link href="/perfumes" className="hover:text-primary transition-colors whitespace-nowrap">
            Note Selector
          </Link>
          
          {user && !user.isAnonymous ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="hover:text-primary transition-colors whitespace-nowrap flex items-center gap-2">
                  Account
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48 rounded-none border-primary/20 bg-background/95 backdrop-blur-xl">
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer focus:bg-primary/10">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                </Link>
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel className="font-headline text-lg">Studio Tools</DropdownMenuLabel>
                    <Link href="/admin/perfumes">
                      <DropdownMenuItem className="cursor-pointer focus:bg-primary/10">
                        <FlaskConical className="mr-2 h-4 w-4" />
                        <span>Product Manager</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/admin/library">
                      <DropdownMenuItem className="cursor-pointer focus:bg-primary/10">
                        <ImageIcon className="mr-2 h-4 w-4" />
                        <span>Image Library</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/admin/carousel">
                      <DropdownMenuItem className="cursor-pointer focus:bg-primary/10">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Carousel Editor</span>
                      </DropdownMenuItem>
                    </Link>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer focus:bg-destructive/10 text-destructive" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login" className="hover:text-primary transition-colors whitespace-nowrap">
              Login
            </Link>
          )}
        </nav>

        {/* Right Section: Utilities */}
        <div className="flex items-center gap-4 z-10">
          <Button variant="ghost" size="icon" className="text-secondary/80 hover:text-primary hover:bg-transparent transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden text-secondary hover:bg-transparent transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-primary/20 p-8 flex flex-col gap-6 text-center uppercase tracking-[0.3em] text-[10px] font-medium text-secondary animate-in slide-in-from-top-4 duration-300">
          <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/profile" onClick={() => setIsMenuOpen(false)}>Intuition Selector</Link>
          <Link href="/perfumes" onClick={() => setIsMenuOpen(false)}>Note Selector</Link>
          {isAdmin && (
            <>
              <Link href="/admin/perfumes" onClick={() => setIsMenuOpen(false)}>Product Manager</Link>
              <Link href="/admin/library" onClick={() => setIsMenuOpen(false)}>Image Library</Link>
              <Link href="/admin/carousel" onClick={() => setIsMenuOpen(false)}>Carousel Editor</Link>
            </>
          )}
          {user && !user.isAnonymous ? (
            <>
              <Link href="/profile" onClick={() => setIsMenuOpen(false)}>Profile</Link>
              <button onClick={handleLogout} className="text-destructive py-2">Logout</button>
            </>
          ) : (
            <Link href="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
          )}
        </div>
      )}
    </header>
  );
}
