'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const API_URL = 'https://backendforml-4llg.onrender.com/fraud/predict';

const demoTransactions = [
    {
      name: "Normal Transaction (LOW)",
      data: {
        Time: 407,
        V1: -0.9181, V2: 0.7985, V3: 1.7534, V4: -0.5769,
        V5: -0.5547, V6: 0.1195, V7: 1.0961, V8: -0.1145,
        V9: -0.2132, V10: -0.7426, V11: -0.1387, V12: 0.5998,
        V13: 1.2089, V14: -0.3814, V15: 0.7163, V16: 0.4729,
        V17: -0.6848, V18: -0.6492, V19: -1.3789, V20: -0.2056,
        V21: 0.0507, V22: 0.2013, V23: 0.0235, V24: 0.1074,
        V25: -0.4644, V26: 0.0049, V27: -0.0680, V28: 0.0938,
        Amount: 146.25
      }
    },
    {
      name: "Suspicious Pattern (MODERATE)",
      data: {
        Time: 472,
      V1: -5.0435, V2: -3.1573, V3: 1.0884, V4: 2.2886,
      V5: 1.3598, V6: -1.0648, V7: 0.3255, V8: -0.0677,
      V9: -0.2709, V10: -0.8385, V11: -0.4145, V12: -0.5031,
      V13: 0.6765, V14: -1.6920, V15: 5.0006, V16: 0.6667,
      V17: 0.5997, V18: 1.7253, V19: 0.2833, V20: 2.1023,
      V21: 0.6616, V22: 0.4354, V23: 1.3759, V24: -0.2938,
      V25: 0.2797, V26: -0.1453, V27: -0.2527, V28: 0.0357,
      Amount: 529
      }
    },
    {
      name: "Confirmed Fraud Pattern (CRITICAL)",
      data: {
        Time: 406,
        V1: -2.312226542,
        V2: 1.951992011,
        V3: -1.609850732,
        V4: 3.997905588,
        V5: -0.522187865,
        V6: -1.426545319,
        V7: -2.537387306,
        V8: 1.391657248,
        V9: -2.770089277,
        V10: -2.772272145,
        V11: 3.202033207,
        V12: -2.899907388,
        V13: -0.595221881,
        V14: -4.289253782,
        V15: 0.38972412,
        V16: -1.14074718,
        V17: -2.830055675,
        V18: -0.016822468,
        V19: 0.416955705,
        V20: 0.126910559,
        V21: 0.517232371,
        V22: -0.035049369,
        V23: -0.465211076,
        V24: 0.320198199,
        V25: 0.044519167,
        V26: 0.177839798,
        V27: 0.261145003,
        V28: -0.143275875,
        Amount: 0
      }
    }
  ];
  

const getRiskColor = (level: string) => {
  switch (level) {
    case 'CRITICAL':
      return 'text-red-600';
    case 'HIGH':
      return 'text-orange-500';
    case 'MEDIUM':
      return 'text-yellow-500';
    default:
      return 'text-green-600';
  }
};

export default function FraudPredictor() {
  const [mode, setMode] = useState<'demo' | 'manual'>('demo');
  const [selectedDemo, setSelectedDemo] = useState(demoTransactions[0]);
  const [manualData, setManualData] = useState(selectedDemo.data);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showInput, setShowInput] = useState(false);

  const runPrediction = async (data: any) => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const response = await res.json();
      setResult(response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (mode === 'demo') {
      runPrediction(selectedDemo.data);
    }
  }, [selectedDemo, mode]);

  const handleManualChange = (key: string, value: number) => {
    setManualData({ ...manualData, [key]: value });
  };

  const activeData = mode === 'demo' ? selectedDemo.data : manualData;

  return (
    <Card className="max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>Credit Card Fraud Detection Engine</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        {/* Mode Switch */}
        <div className="flex gap-3">
          <Button
            variant={mode === 'demo' ? 'default' : 'outline'}
            onClick={() => setMode('demo')}
          >
            Demo Mode
          </Button>
          <Button
            variant={mode === 'manual' ? 'default' : 'outline'}
            onClick={() => setMode('manual')}
          >
            Manual Mode
          </Button>
        </div>

        {/* Demo Buttons */}
        {mode === 'demo' && (
          <div>
            <Label>Select Scenario</Label>
            <div className="flex gap-3 mt-2">
              {demoTransactions.map((demo) => (
                <Button
                  key={demo.name}
                  variant={selectedDemo.name === demo.name ? "default" : "outline"}
                  onClick={() => setSelectedDemo(demo)}
                >
                  {demo.name}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Manual Inputs */}
        {mode === 'manual' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[400px] overflow-y-auto pr-2">
            {Object.entries(manualData).map(([key, value]) => (
              <div key={key}>
                <Label className="text-xs">{key}</Label>
                <Input
                  type="number"
                  value={value}
                  onChange={(e) =>
                    handleManualChange(key, Number(e.target.value))
                  }
                />
              </div>
            ))}
            <div className="col-span-full">
              <Button onClick={() => runPrediction(manualData)} className="w-full">
                Run Custom Transaction
              </Button>
            </div>
          </div>
        )}

        {loading && <p>Analyzing transaction...</p>}

        {/* Result Section */}
        {result && (
          <>
            <Separator />

            <div className="space-y-3">

              <div>
                <p className="text-lg font-semibold">
                  Fraud Probability: {(result.fraud_probability * 100).toFixed(2)}%
                </p>

                <p className={`text-lg font-bold ${getRiskColor(result.risk_level)}`}>
                  Risk Level: {result.risk_level}
                </p>

                <p className="text-sm text-muted-foreground">
                  Decision: {result.will_block_transaction ? "🚫 Block Transaction" : "✅ Allow Transaction"}
                </p>

                <p className="text-xs text-muted-foreground">
                  Threshold Used: {result.threshold_used?.toFixed(4)}
                </p>
              </div>

              {/* Show Input Toggle */}
              <Button
                variant="outline"
                onClick={() => setShowInput(!showInput)}
              >
                {showInput ? "Hide Input Values" : "Show Input Values"}
              </Button>

              {showInput && (
                <div className="bg-muted/40 p-4 rounded-md text-xs max-h-64 overflow-y-auto">
                  <pre>{JSON.stringify(activeData, null, 2)}</pre>
                </div>
              )}

            </div>
          </>
        )}

      </CardContent>
    </Card>
  );
}
