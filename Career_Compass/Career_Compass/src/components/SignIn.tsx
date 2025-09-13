import React, { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';

interface SignInProps {
    onSignInSuccess: (username: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onSignInSuccess, isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;


        alert(`Welcome, ${email}!`);
        onSignInSuccess(email);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            {/* Modal Container */}
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 md:p-12 relative animate-fadeIn">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Header */}
                <h2 className="text-3xl font-bold text-slate-800 mb-3 text-center">Sign In</h2>
                <p className="text-center text-slate-500 mb-6">
                    Access your personalized CareerCompass account
                </p>

                {/* Form */}
                <form onSubmit={handleSignIn} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-2 text-slate-700">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="flex-1 outline-none placeholder-slate-400"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="ml-3 text-slate-500 hover:text-slate-700 transition"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* Sign In Button */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold text-lg hover:scale-105 transform transition"
                    >
                        Sign In
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-5">
                    <hr className="flex-1 border-gray-300" />
                    <span className="px-3 text-gray-400 text-sm">or</span>
                    <hr className="flex-1 border-gray-300" />
                </div>

                {/* Footer Links */}
                <div className="text-center space-y-2">
                    <p className="text-sm text-slate-500">
                        Don't have an account?{' '}
                        <button className="text-blue-600 font-medium hover:underline">Sign Up</button>
                    </p>
                    <p className="text-sm text-slate-500">
                        <button className="text-blue-600 font-medium hover:underline">Forgot password?</button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
