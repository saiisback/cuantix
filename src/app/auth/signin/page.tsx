// "use client";

// import { useState } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { authClient } from '@/lib/auth-client';
// import { Code, Eye, EyeOff } from 'lucide-react';

// export default function SignInPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setIsLoading(true);

//     try {
//       const { data, error: authError } = await authClient.signIn.email({
//         email,
//         password,
//       });

//       if (authError) {
//         setError(authError.message);
//       } else if (data) {
//         router.push('/student/dashboard');
//       }
//     } catch (err: any) {
//       setError(err.message || 'An unexpected error occurred.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
//       <div className="w-full max-w-md p-8 space-y-6">
//         {/* Header */}
//         <div className="text-center">
//           <div className="flex items-center justify-center gap-2 mb-4">
//             <Code className="w-8 h-8" />
//             <span className="text-2xl font-bold">Cuantix</span>
//           </div>
//           <h1 className="text-2xl font-bold">Sign In</h1>
//           <p className="text-muted-foreground">Enter your credentials to access your account</p>
//         </div>

//         {/* Sign In Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {error && (
//             <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
//               {error}
//             </div>
//           )}

//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-2">
//               Email Address
//             </label>
//             <input
//               id="email"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
//               placeholder="Enter your email"
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-2">
//               Password
//             </label>
//             <div className="relative">
//               <input
//                 id="password"
//                 type={showPassword ? 'text' : 'password'}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className="w-full px-3 py-2 pr-10 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
//                 placeholder="Enter your password"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
//               >
//                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </button>
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//           >
//             {isLoading ? 'Signing In...' : 'Sign In'}
//           </button>
//         </form>

//         {/* Sign Up Link */}
//         <div className="text-center">
//           <p className="text-sm text-muted-foreground">
//             Don't have an account?{' '}
//             <Link
//               href="/auth/signup"
//               className="text-primary hover:text-primary/80 font-medium"
//             >
//               Sign up here
//             </Link>
//           </p>
//         </div>

//         {/* Demo Account Info */}
//         <div className="mt-6 p-4 bg-muted/50 rounded-md">
//           <h3 className="text-sm font-medium mb-2">Demo Account</h3>
//           <p className="text-xs text-muted-foreground mb-2">
//             Use these credentials to test the platform:
//           </p>
//           <div className="text-xs space-y-1">
//             <p><strong>Email:</strong> john.doe@example.com</p>
//             <p><strong>Password:</strong> (You'll need to create an account first)</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { Code, Eye, EyeOff } from 'lucide-react';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError(null);
  setIsLoading(true);

  try {
    const { data, error: authError } = await authClient.signIn.email({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
    } else if (data) {
      router.push('/admin/dashboard'); // <-- changed here
    }
  } catch (err: any) {
    setError(err.message || 'An unexpected error occurred.');
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md p-8 space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Code className="w-8 h-8" />
            <span className="text-2xl font-bold">Cuantix</span>
          </div>
          <h1 className="text-2xl font-bold">Sign In</h1>
          <p className="text-muted-foreground">Enter your credentials to access your account</p>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 pr-10 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link
              href="/auth/signup"
              className="text-primary hover:text-primary/80 font-medium"
            >
              Sign up here
            </Link>
          </p>
        </div>

        {/* Demo Account Info */}
        <div className="mt-6 p-4 bg-muted/50 rounded-md">
          <h3 className="text-sm font-medium mb-2">Demo Account</h3>
          <p className="text-xs text-muted-foreground mb-2">
            Use these credentials to test the platform:
          </p>
          <div className="text-xs space-y-1">
            <p><strong>Email:</strong> john.doe@example.com</p>
            <p><strong>Password:</strong> (You'll need to create an account first)</p>
          </div>
        </div>
      </div>
    </div>
  );
}




