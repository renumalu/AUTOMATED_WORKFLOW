import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Shield, Lock, Cpu, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = (e) => {
    e.preventDefault();
    // Mock Auth
    localStorage.setItem('sentinel_token', 'mock_token_123');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-black text-white font-rajdhani">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,243,255,0.1),transparent_70%)] animate-pulse"></div>
      </div>

      <div className="z-10 w-full max-w-md p-8 space-y-8 bg-black/40 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,243,255,0.2)] relative group hover:border-primary/50 transition-all duration-500">
        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary"></div>

        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
             <div className="p-3 bg-primary/10 rounded-full border border-primary/50 shadow-[0_0_15px_rgba(0,243,255,0.5)]">
                <Shield className="w-10 h-10 text-primary" />
             </div>
          </div>
          <h1 className="text-4xl font-orbitron font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-primary/50">
            SENTINEL-X
          </h1>
          <p className="text-muted-foreground font-mono text-sm tracking-widest">AUTONOMOUS SYSTEM AUDITOR</p>
        </div>

        <div className="flex gap-2 p-1 bg-white/5 rounded-none border border-white/10">
            <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 text-xs font-orbitron tracking-widest transition-all duration-300 ${isLogin ? 'bg-primary/20 text-primary border border-primary/50 shadow-[0_0_10px_rgba(0,243,255,0.2)]' : 'text-gray-500 hover:text-white'}`}
            >
                ACCESS
            </button>
            <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 text-xs font-orbitron tracking-widest transition-all duration-300 ${!isLogin ? 'bg-secondary/20 text-secondary border border-secondary/50 shadow-[0_0_10px_rgba(255,0,255,0.2)]' : 'text-gray-500 hover:text-white'}`}
            >
                REGISTER
            </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs font-mono text-primary/80 ml-1">OPERATOR ID</label>
                <div className="relative">
                    <Cpu className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <Input 
                        placeholder="ENTER ID..." 
                        className="pl-10 bg-black/50 border-white/10 focus:border-primary text-white font-mono rounded-none h-10 transition-colors"
                        defaultValue="ADMIN_001"
                    />
                </div>
            </div>
            
            <div className="space-y-2">
                <label className="text-xs font-mono text-primary/80 ml-1">ACCESS KEY</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <Input 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10 bg-black/50 border-white/10 focus:border-primary text-white font-mono rounded-none h-10 transition-colors"
                        defaultValue="password"
                    />
                </div>
            </div>

            <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/50 rounded-none h-12 font-orbitron tracking-widest group-hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all">
                {isLogin ? 'INITIATE SEQUENCE' : 'REQUEST CLEARANCE'}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
        </form>

        <div className="text-center">
            <p className="text-[10px] text-gray-600 font-mono">SECURE CONNECTION // GEMINI-3 ENCRYPTED</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
