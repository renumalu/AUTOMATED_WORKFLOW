import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Terminal } from './components/Terminal';
import { ChaosPanel } from './components/ChaosPanel';
import LandingPage from './LandingPage';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Activity, Brain, Server, ShieldCheck, Zap, Database, Volume2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// TTS Helper
const speak = (text) => {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop previous
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.1;
        utterance.pitch = 0.9; // Slightly robotic/serious
        window.speechSynthesis.speak(utterance);
    }
};

// Dashboard Component
const Dashboard = () => {
  const [status, setStatus] = useState(null);
  const [cycles, setCycles] = useState([]);
  const [selectedCycle, setSelectedCycle] = useState(null);
  const [lastTelemetry, setLastTelemetry] = useState(null);
  const [voiceEnabled, setVoiceEnabled] = useState(true); // Default ON for demo
  
  // Track previous level to detect transitions
  const prevLevelRef = useRef(1);

  useEffect(() => {
    const poll = async () => {
        try {
            const [statusRes, cyclesRes] = await Promise.all([
                axios.get(`${BACKEND_URL}/api/sentinel/status`),
                axios.get(`${BACKEND_URL}/api/sentinel/cycles`)
            ]);
            
            const newStatus = statusRes.data;
            const newCycles = cyclesRes.data;
            
            setStatus(newStatus);
            setCycles(newCycles);
            setLastTelemetry(new Date().toLocaleTimeString());

            // --- TTS LOGIC ---
            if (voiceEnabled && newStatus && newStatus.thinking_level) {
                const currentLevel = newStatus.thinking_level;
                const prevLevel = prevLevelRef.current;
                
                // 1. Detect Escalation to Level 3
                if (currentLevel === 3 && prevLevel < 3) {
                    speak("Critical failure detected. Escalating to Thinking Level 3. Authorizing autonomic repair.");
                }
                
                // 2. Detect Successful Repair (Check latest cycle)
                if (newCycles.length > 0) {
                    const latest = newCycles[0];
                    // Only speak if this is a NEW repair (timestamp check or just simple heuristic for demo)
                    // We check if the latest cycle IS a repair cycle and we haven't spoken it yet (simple debounce via level reset)
                    if (latest.repair_signature && currentLevel === 1 && prevLevel === 3) {
                         speak("Autonomic repair executed successfully. System stabilized. Returning to routine monitoring.");
                    }
                }

                prevLevelRef.current = currentLevel;
            }

        } catch (e) {
            console.error("Polling failed", e);
        }
    };

    const interval = setInterval(poll, 2000);
    poll(); 
    return () => clearInterval(interval);
  }, [voiceEnabled]); // Re-bind if voice setting changes

  const getLevelColor = (level) => {
      if (level === 1) return "text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]";
      if (level === 2) return "text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]";
      return "text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse";
  };

  return (
    <div className="min-h-screen p-8 space-y-8 bg-[url('https://images.unsplash.com/photo-1688377051459-aebb99b42bff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBjaXR5JTIwbmlnaHQlMjBuZW9ufGVufDB8fHx8MTc3MDIxNDYxN3ww&ixlib=rb-4.1.0&q=85')] bg-cover bg-fixed bg-center">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-0"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-6 gap-4">
            <div>
                <h1 className="text-4xl md:text-6xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                    SENTINEL-X
                </h1>
                <p className="text-sm md:text-xl font-rajdhani text-muted-foreground mt-2 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-purple-400" />
                    AUTONOMOUS SYSTEM AUDITOR // GEMINI-3 POWERED
                </p>
            </div>
            <div className="flex gap-4 items-center">
                <button 
                    onClick={() => setVoiceEnabled(!voiceEnabled)}
                    className={`flex items-center gap-2 px-3 py-1 rounded border text-xs font-mono transition-colors ${voiceEnabled ? 'border-green-500 text-green-400 bg-green-900/20' : 'border-gray-500 text-gray-500'}`}
                >
                    <Volume2 className="w-3 h-3" />
                    {voiceEnabled ? 'VOICE: ON' : 'VOICE: OFF'}
                </button>
                <Badge variant="outline" className="border-primary text-primary px-4 py-1 text-xs font-mono bg-primary/5">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></div>
                    SYSTEM ONLINE
                </Badge>
                <Badge variant="outline" className="border-secondary text-secondary px-4 py-1 text-xs font-mono bg-secondary/5">
                    VERSION 3.6.0
                </Badge>
            </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Status & Chaos */}
            <div className="space-y-8">
                {/* Thinking Level */}
                <Card className="bg-black/60 border-primary/20 backdrop-blur-xl relative overflow-hidden">
                    <div className={`absolute inset-0 opacity-10 ${status?.thinking_level === 3 ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}></div>
                    <CardContent className="pt-6 flex flex-col items-center justify-center min-h-[220px]">
                        <div className="relative">
                             <Brain className={`w-20 h-20 mb-4 transition-all duration-500 ${getLevelColor(status?.thinking_level || 1)}`} />
                             {status?.thinking_level === 3 && (
                                 <Zap className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-bounce" />
                             )}
                        </div>
                        <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest">Cognitive State</h2>
                        <div className={`text-7xl font-orbitron font-bold mt-2 transition-all duration-300 ${getLevelColor(status?.thinking_level || 1)}`}>
                            LEVEL {status?.thinking_level || 1}
                        </div>
                        <p className="text-center text-sm text-gray-300 mt-4 font-rajdhani px-4 border-t border-white/10 pt-2 w-full">
                            {status?.thinking_level === 1 && "Routine Monitoring: System parameters within baseline."}
                            {status?.thinking_level === 2 && "Investigation Active: Correlating anomalies with memory."}
                            {status?.thinking_level === 3 && "CRITICAL: Strategy Revision & Autonomic Repair Authorized."}
                        </p>
                    </CardContent>
                </Card>

                <ChaosPanel />
            </div>

            {/* Middle Column: Terminal */}
            <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-orbitron text-white flex items-center gap-2">
                        <Server className="w-5 h-5 text-green-400" />
                        LIVE NEURAL LOGS
                    </h2>
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                        <Activity className="w-3 h-3 text-primary animate-pulse" />
                        {lastTelemetry ? `LAST PACKET: ${lastTelemetry}` : 'CONNECTING...'}
                    </div>
                </div>
                <Terminal cycles={cycles} />
            </div>

        </div>

        {/* Cycle Gallery with Modal Trigger */}
        <div className="mt-12">
            <h2 className="text-2xl font-orbitron text-white mb-6 flex items-center gap-2">
                <Database className="w-6 h-6 text-secondary" />
                RECENT THOUGHT SIGNATURES
                <span className="text-sm text-gray-500 font-rajdhani ml-2">(Click card to expand)</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {cycles.slice(0, 4).map(cycle => (
                    <Card 
                        key={cycle.id} 
                        className={`bg-black/40 cursor-pointer hover:scale-[1.02] transition-all duration-300 group relative overflow-hidden ${cycle.repair_signature ? 'border-green-500/50 bg-green-900/10' : cycle.anomalies_detected.length > 0 ? 'border-red-500/50' : 'border-white/10 hover:border-primary/50'}`}
                        onClick={() => setSelectedCycle(cycle)}
                    >
                        <CardContent className="pt-6">
                            <div className="flex justify-between mb-2">
                                <Badge variant="secondary" className="text-[10px] bg-white/5 text-gray-300">{new Date(cycle.timestamp).toLocaleTimeString()}</Badge>
                                {cycle.repair_signature ? (
                                    <Badge className="bg-green-500/20 text-green-400 border border-green-500/50 text-[10px]">REPAIRED</Badge>
                                ) : cycle.anomalies_detected.length > 0 ? (
                                    <Badge className="bg-red-500/20 text-red-400 border border-red-500/50 text-[10px] animate-pulse">ANOMALY</Badge>
                                ) : (
                                    <Badge className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px]">CLEAN</Badge>
                                )}
                            </div>
                            
                            <div className="text-sm font-mono text-gray-300 mb-2 truncate" title={cycle.plan_signature?.action_reasoning}>
                                <span className="text-primary">{'>'}</span> {cycle.plan_signature?.action_reasoning}
                            </div>

                            {/* Mini Context Indicator */}
                            {cycle.plan_signature?.memory_context?.length > 0 && (
                                <div className="mt-2 flex items-center gap-1 text-[10px] text-gray-500">
                                    <Brain className="w-3 h-3" />
                                    <span>Context Used</span>
                                </div>
                            )}

                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

        {/* Detail Modal */}
        <Dialog open={!!selectedCycle} onOpenChange={() => setSelectedCycle(null)}>
            <DialogContent className="bg-black/95 border border-primary/20 text-white max-w-2xl font-rajdhani">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-orbitron text-primary flex items-center gap-2">
                         <Activity className="w-5 h-5" />
                         CYCLE REPORT: {selectedCycle?.id?.split('.')[0]}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400 font-mono text-xs">
                        TIMESTAMP: {selectedCycle && new Date(selectedCycle.timestamp).toLocaleString()}
                    </DialogDescription>
                </DialogHeader>
                
                {selectedCycle && (
                    <ScrollArea className="h-[400px] pr-4 space-y-6">
                        {/* 1. PLAN */}
                        <div className="space-y-2 border-l-2 border-blue-500 pl-4 py-1">
                            <h3 className="text-blue-400 font-bold font-orbitron">1. PLAN (Level {selectedCycle.thinking_level})</h3>
                            <p className="text-gray-300 text-sm">{selectedCycle.plan_signature?.action_reasoning}</p>
                            
                            {selectedCycle.plan_signature?.memory_context?.length > 0 && (
                                <div className="mt-2 bg-blue-900/10 p-2 rounded text-xs font-mono text-blue-300">
                                    <div className="flex items-center gap-2 mb-1"><Brain className="w-3 h-3" /> MEMORY CONTEXT:</div>
                                    <ul className="list-disc list-inside">
                                        {selectedCycle.plan_signature.memory_context.map((m, i) => (
                                            <li key={i} className="truncate">{m}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* 2. EXECUTE */}
                        <div className="space-y-2 border-l-2 border-yellow-500 pl-4 py-1">
                            <h3 className="text-yellow-400 font-bold font-orbitron">2. EXECUTION</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {selectedCycle.results.map((res, i) => (
                                    <div key={i} className={`p-2 rounded border ${res.success ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'} text-xs`}>
                                        <div className="font-mono">{res.status_code || 'ERR'} | {res.response_time_ms.toFixed(0)}ms</div>
                                        {!res.success && <div className="text-red-400 truncate">{res.error_message || 'Failed'}</div>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 3. VERIFY */}
                        <div className="space-y-2 border-l-2 border-purple-500 pl-4 py-1">
                            <h3 className="text-purple-400 font-bold font-orbitron">3. VERIFICATION</h3>
                            <p className="text-gray-300 text-sm">{selectedCycle.verification_signature?.belief}</p>
                            {selectedCycle.anomalies_detected.length > 0 && (
                                <div className="text-red-400 text-xs font-mono mt-1">
                                    ANOMALIES: {selectedCycle.anomalies_detected.join(', ')}
                                </div>
                            )}
                        </div>

                        {/* 4. REPAIR (If exists) */}
                        {selectedCycle.repair_signature && (
                            <div className="space-y-2 border-l-2 border-green-500 pl-4 py-1 bg-green-900/10 rounded-r-lg">
                                <h3 className="text-green-400 font-bold font-orbitron flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4" /> 4. AUTONOMIC REPAIR
                                </h3>
                                <p className="text-gray-200 text-sm">{selectedCycle.repair_signature.action_reasoning}</p>
                                <div className="text-green-300 text-xs font-mono">STATUS: SUCCESS - System Config Reset</div>
                            </div>
                        )}
                    </ScrollArea>
                )}
            </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
