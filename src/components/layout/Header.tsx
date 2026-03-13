
"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, User, ShoppingBag, Menu, LogOut, Home, SearchCheck, Sparkles, Settings, ImageIcon, LogIn } from "lucide-react";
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

  // Fetch user profile to check for Admin role
  const profileRef = useMemoFirebase(() => 
    user ? doc(db, 'users', user.uid) : null
  , [db, user]);
  
  const { data: profile } = useDoc(profileRef);
  
  // indispirit@gmail.com is hardcoded as admin for this prototype
  const isAdmin = profile?.role === 'admin' || user?.email === 'indispirit@gmail.com';

  const handleLogout = () => {
    signOut(auth);
  };

  const WORD_LOGO = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Maroma%20Logo%2FMaroma%20WORD%20only%202025-01.png?alt=media&token=8ef775b6-650d-49d5-92d5-c76b3ee99e6b";
  const EMBLEM_LOGO = "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Maroma%20Logo%2FLOGO%20only%20NEW%20TRANS%202025.png?alt=media&token=8e61bd32-9371-47aa-ad9e-fd22aea3413d";

  return (
    <header className="fixed top-0 z-[100] w-full bg-background/40 backdrop-blur-xl border-b border-primary/20">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 group -ml-[14mm]">
            <div className="relative w-5 h-5 md:w-7 md:h-7">
              <Image 
                src={EMBLEM_LOGO} 
                alt="Maroma Emblem"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="relative w-18 h-4 md:w-24 md:h-6">
              <Image 
                src={WORD_LOGO} 
                alt="Maroma"
                fill
                className="object-contain"
                priority
              />
            </div>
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
            
            {isAdmin && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-auto p-0 hover:bg-transparent hover:text-primary flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] uppercase transition-colors">
                    <Settings className="w-3 h-3" />
                    Management
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 rounded-none border-primary/20 bg-background/95 backdrop-blur-xl">
                  <DropdownMenuLabel className="font-headline text-lg">Studio Tools</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href="/admin/library">
                    <DropdownMenuItem className="cursor-pointer focus:bg-primary/10">
                      <ImageIcon className="mr-2 h-4 w-4" />
                      <span>Asset Library</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/admin/carousel">
                    <DropdownMenuItem className="cursor-pointer focus:bg-primary/10">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Carousel Editor</span>
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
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
          
          {user && !user.isAnonymous ? (
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="text-primary hover:bg-transparent transition-colors">
                <User className="w-5 h-5" />
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="ghost" size="icon" className="text-secondary/60 hover:text-primary hover:bg-transparent transition-colors">
                <LogIn className="w-5 h-5" />
              </Button>
            </Link>
          )}
          
          {user && !user.isAnonymous && (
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
          {isAdmin && (
            <>
              <Link href="/admin/library" onClick={() => setIsMenuOpen(false)}>Asset Library</Link>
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
