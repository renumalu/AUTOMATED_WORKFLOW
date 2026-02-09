import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Terminal = ({ cycles }) => {
  return (
    <div className="bg-black/80 border border-white/10 p-4 h-[400px] overflow-y-auto font-mono text-xs shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="text-muted-foreground ml-2">SENTINEL-X KERNEL LOGS</span>
      </div>
      
      <div className="space-y-2">
        {cycles.map((cycle) => (
            <div key={cycle.id} className="animate-in fade-in slide-in-from-left-2 duration-300">
                <div className="text-gray-500">[{new Date(cycle.timestamp).toLocaleTimeString()}] CYCLE ID: {cycle.id.split('.')[0]}</div>
                
                {cycle.plan_signature && (
                    <div className="text-blue-400 pl-4">
                        <span className="text-primary">{'>'} PLAN:</span> Level {cycle.thinking_level} | {cycle.plan_signature.action_reasoning}
                    </div>
                )}
                
                {cycle.execution_signature && (
                    <div className="text-yellow-400 pl-4">
                         <span className="text-primary">{'>'} EXEC:</span> Results: {cycle.execution_signature.evidence_collected.results}
                    </div>
                )}

                {cycle.verification_signature && (
                     <div className={`${cycle.anomalies_detected.length > 0 ? 'text-red-500' : 'text-green-400'} pl-4`}>
                        <span className="text-primary">{'>'} VERIFY:</span> {cycle.verification_signature.belief}
                     </div>
                )}

                {cycle.repair_signature && (
                     <div className="text-green-300 pl-4 border-l-2 border-green-500 ml-4 my-1 py-1 bg-green-900/10">
                        <div className="flex items-center gap-2">
                             <ShieldCheck className="w-4 h-4" />
                             <span className="font-bold">AUTONOMIC REPAIR EXECUTED</span>
                        </div>
                        <div className="ml-6">Reason: {cycle.repair_signature.action_reasoning}</div>
                        <div className="ml-6">Result: {cycle.repair_signature.evidence_collected.success ? 'SUCCESS' : 'FAILURE'}</div>
                     </div>
                )}
                 
                 {/* Explicit Telemetry for Level 3 Escalation */}
                 {cycle.thinking_level === 3 && !cycle.repair_signature && (
                     <div className="text-red-500 pl-4 font-bold animate-pulse">
                         {'>'} ALERT: CRITICAL ESCALATION -> LEVEL 3
                     </div>
                 )}

                <div className="h-[1px] bg-white/5 my-2 w-full"></div>
            </div>
        ))}
        {cycles.length === 0 && <div className="text-gray-500 animate-pulse">Waiting for system start...</div>}
      </div>
    </div>
  );
};
