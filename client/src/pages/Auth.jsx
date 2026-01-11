import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Wallet, Mail, Lock, User, ArrowRight } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const { login, register } = useContext(AuthContext);

    const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Debugging: Log what you are sending
    console.log("Sending Data:", formData);

    try {
        if (isLogin) {
            // Ensure keys match your backend (email, password)
            await login(formData.email, formData.password);
        } else {
            // Ensure keys match your backend (name, email, password)
            await register(formData.name, formData.email, formData.password);
        }
    } catch (err) {
        // Detailed Debugging: See what the server actually said
        console.error("Server Response Error:", err.response?.data);
        alert(err.response?.data?.message || 'Authentication failed');
    }
};

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
            
            {/* UNIFIED BRANDING HEADER */}
            <div className="text-center mb-10">
                <div className="flex justify-center mb-4">
                    <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-100">
                        <Wallet className="text-white" size={40} />
                    </div>
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    Personal <span className="text-indigo-600">Finance</span> Tracker
                </h1>
                <p className="mt-2 text-gray-500 font-medium italic">
                    Securely manage your Rands on the go.
                </p>
            </div>

            {/* AUTH CARD */}
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    {isLogin ? 'Login' : 'Create Account'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div className="transition-all">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input 
                                    type="text" 
                                    required 
                                    className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition-all"
                                    placeholder="John Doe"
                                    value={formData.name} 
                                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                            <input 
                                type="email" 
                                required 
                                className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition-all"
                                placeholder="you@example.com"
                                value={formData.email} 
                                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                            <input 
                                type="password" 
                                required 
                                className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition-all"
                                placeholder="••••••••"
                                value={formData.password} 
                                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 transition-all transform active:scale-95 mt-2 flex items-center justify-center gap-2"
                    >
                        <span>{isLogin ? 'Sign In' : 'Register Now'}</span>
                        <ArrowRight size={18} />
                    </button>
                </form>

                {/* Toggle Link */}
                <div className="mt-6 text-center text-sm text-gray-500 border-t border-gray-50 pt-6">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                    >
                        {isLogin ? 'Register here' : 'Login here'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Auth;