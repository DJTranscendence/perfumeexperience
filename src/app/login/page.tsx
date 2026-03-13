
'use client';

import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { initiateEmailSignIn, initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { doc, serverTimestamp } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowRight, UserPlus, LogIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasCreatedProfile = useRef(false);
  
  const auth = useAuth();
  const db = useFirestore();
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  // Redirect if already logged in and not in the middle of a signup process
  useEffect(() => {
    if (user && !user.isAnonymous && isLogin) {
      router.push('/profile');
    }
  }, [user, isLogin, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const action = isLogin 
      ? initiateEmailSignIn(auth, email, password)
      : initiateEmailSignUp(auth, email, password);

    action.catch((error: any) => {
      setIsSubmitting(false);
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: error.message || "Failed to authenticate. Please check your credentials.",
      });
    });
  };

  // Profile creation listener for new signups
  useEffect(() => {
    if (user && !user.isAnonymous && !isLogin && !hasCreatedProfile.current) {
      hasCreatedProfile.current = true;
      
      const userProfileRef = doc(db, 'users', user.uid);
      setDocumentNonBlocking(userProfileRef, {
        id: user.uid,
        email: user.email,
        firstName: firstName || 'Maroma',
        lastName: lastName || 'Connoisseur',
        role: user.email === 'indispirit@gmail.com' ? 'admin' : 'user', // Hardcoded admin for specific email
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        warmthPreference: 50,
        freshnessPreference: 50,
        sweetnessPreference: 50,
        earthinessPreference: 50,
      }, { merge: true });
      
      toast({
        title: "Welcome to Maroma",
        description: "Your sensory journey begins now.",
      });
      
      router.push('/profile');
    }
  }, [user, isLogin, db, firstName, lastName, router, toast]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-24 flex items-center justify-center">
        <Card className="w-full max-w-md rounded-none border-primary/20 shadow-none bg-white/50 backdrop-blur-sm p-4">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              {isLogin ? <LogIn className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
            </div>
            <CardTitle className="font-headline text-3xl">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </CardTitle>
            <CardDescription className="uppercase tracking-widest text-[10px] font-bold">
              {isLogin ? 'Continue your olfactory journey' : 'Join the Maroma sensory circle'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-primary">First Name</label>
                    <Input 
                      required 
                      className="rounded-none border-primary/20" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-primary">Last Name</label>
                    <Input 
                      required 
                      className="rounded-none border-primary/20" 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-primary">Email Address</label>
                <Input 
                  type="email" 
                  required 
                  className="rounded-none border-primary/20"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-primary">Password</label>
                <Input 
                  type="password" 
                  required 
                  className="rounded-none border-primary/20"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-none uppercase tracking-widest text-xs font-bold"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : (isLogin ? 'Sign In' : 'Register')}
                {!isSubmitting && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>

              <div className="text-center pt-4">
                <button 
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setIsSubmitting(false);
                  }}
                  className="text-[10px] uppercase tracking-widest font-bold text-secondary/60 hover:text-primary transition-colors"
                >
                  {isLogin ? "Don't have an account? Create one" : "Already have an account? Sign In"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
