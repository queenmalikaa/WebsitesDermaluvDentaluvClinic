

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// SVG Icons as React Components for cleaner use
const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const GoogleIcon = () => (
  <svg className="w-5" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.657-3.356-11.303-7.962l-6.571,4.819C9.656,39.663,16.318,44,24,44z"></path>
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.901,36.626,44,30.638,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
  </svg>
);


const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Dummy login credentials check
    if (email === 'adminddc@gmail.com' && password === '123') {
      console.log('Dummy login successful');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="relative flex w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center animate-fade-in">
            <div className="mb-10 text-left">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">
                    Sign In
                </h1>
                <p className="text-gray-500 mt-3">
                    Welcome back! Please enter your details.
                </p>
            </div>
          
            <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Email Input */}
                <div>
                    <label htmlFor="email-address" className="text-sm font-medium text-gray-600">Email</label>
                    <div className="relative mt-2">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2">
                            <EmailIcon />
                        </span>
                        <input
                            id="email-address"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all duration-300"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>

                {/* Password Input */}
                <div>
                    <div className="flex justify-between items-center">
                        <label htmlFor="password" className="text-sm font-medium text-gray-600">Password</label>
                        <a href="#" className="text-sm font-medium text-brand-primary hover:underline">
                            Forgot password?
                        </a>
                    </div>
                    <div className="relative mt-2">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2">
                            <LockIcon />
                        </span>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary transition-all duration-300"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </div>
                
                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                        <p>{error}</p>
                    </div>
                )}

                {/* Submit Button */}
                <div>
                    <button
                    type="submit"
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent text-base font-semibold rounded-lg text-white bg-brand-dark hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    >
                    Sign In
                    </button>
                </div>
            </form>

            {/* Separator */}
            <div className="mt-8 flex items-center justify-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm">or</span>
                <div className="flex-grow border-t border-gray-200"></div>
            </div>

            {/* Social Login */}
            <div className="mt-6">
                <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100/50 transition-colors">
                    <GoogleIcon />
                    Sign in with Google
                </button>
            </div>
            
            {/* Sign Up Link */}
            <div className="mt-10 text-center text-sm text-gray-600">
                <p>
                    Don't have an account?{' '}
                    <Link to="#" className="font-medium text-brand-primary hover:underline">
                        Sign up for free
                    </Link>
                </p>
            </div>
        </div>

        {/* Right Side - Image & Quote */}
        <div className="relative hidden md:block md:w-1/2">
          <img
            src="https://ik.imagekit.io/rlfrjbznm/trt3.png?updatedAt=1757991773778"
            alt="Professional facial treatment"
            className="w-full h-full object-cover"
          />
           <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-12 text-white">
               <div className="transform transition-transform duration-500 hover:translate-x-2">
                    <blockquote className="text-3xl font-serif font-bold leading-tight">
                        “The best foundation you can wear is healthy glowing skin.”
                    </blockquote>
                    <p className="mt-4 text-lg font-light opacity-80">
                        Your journey to radiance starts here.
                    </p>
               </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Login;