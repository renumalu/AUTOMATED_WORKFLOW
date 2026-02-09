import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Zap, AlertTriangle, ShieldAlert } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const ChaosPanel = () => {
    const [config, setConfig] = useState({
        is_active: false,
        latency_ms: 0,
        error_rate: 0.0,
        broken_components: []
    });

    const updateChaos = async (newConfig) => {
        try {
            const merged = { ...config, ...newConfig };
            setConfig(merged);
            await axios.post(`${BACKEND_URL}/api/target/chaos/config`, merged);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <Card className="bg-black/50 border-red-500/30 backdrop-blur-md">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-500 font-orbitron">
                    <ShieldAlert className="w-5 h-5" />
                    TARGET SYSTEM CHAOS
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                    <span className="font-rajdhani font-bold">Chaos Mode Active</span>
                    <Switch 
                        checked={config.is_active}
                        onCheckedChange={(c) => updateChaos({ is_active: c })}
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Latency Injection</span>
                        <span className="text-red-400">{config.latency_ms}ms</span>
                    </div>
                    <Slider 
                        value={[config.latency_ms]}
                        max={5000}
                        step={100}
                        onValueChange={(v) => updateChaos({ latency_ms: v[0] })}
                        className="cursor-pointer"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Error Rate (503s)</span>
                        <span className="text-red-400">{(config.error_rate * 100).toFixed(0)}%</span>
                    </div>
                    <Slider 
                        value={[config.error_rate]}
                        max={1.0}
                        step={0.1}
                        onValueChange={(v) => updateChaos({ error_rate: v[0] })}
                        className="cursor-pointer"
                    />
                </div>

                <Button 
                    variant="destructive" 
                    className="w-full font-orbitron tracking-widest clip-path-slant"
                    onClick={() => updateChaos({ 
                        is_active: true, 
                        latency_ms: 2000, 
                        error_rate: 0.5 
                    })}
                >
                    <Zap className="mr-2 h-4 w-4" />
                    TRIGGER CRITICAL FAILURE
                </Button>
            </CardContent>
        </Card>
    );
};
