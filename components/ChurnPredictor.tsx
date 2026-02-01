'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const API_URL = 'https://backendforml-4llg.onrender.com/churn/predict';

const formatFeatureName = (feature: string) => {
  return feature
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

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

export default function ChurnPredictor() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const [form, setForm] = useState({
    total_mrr: 4000,
    avg_seats: 8,
    upgrade_count: 0,
    downgrade_count: 2,
    auto_renew_ratio: 0,
    subscription_count: 1,
    days_since_last_subscription: 30,
    ticket_count: 3,
    avg_resolution_time: 20,
    avg_satisfaction: 3,
    escalation_ratio: 0.2,
    days_since_last_ticket: 20,
    active_subscription_at_cutoff: 1,
    tenure_days: 150,
  });

  const handleChange = (key: string, value: any) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Prediction failed');

      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Churn Risk Prediction</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        {/* INPUT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {Object.entries(form).map(([key, value]) => (
            <div key={key}>
              <Label>{formatFeatureName(key)}</Label>
              <Input
                type="number"
                value={value}
                onChange={(e) => handleChange(key, Number(e.target.value))}
              />
            </div>
          ))}

        </div>

        <Button onClick={handleSubmit} disabled={loading} className="w-full">
          {loading ? 'Analyzing Risk...' : 'Predict Churn Risk'}
        </Button>

        {error && <p className="text-sm text-red-500">{error}</p>}

        {result && (
          <div className="space-y-6 mt-6">
            <Separator />

            {/* Probability + Risk */}
            <div>
              <p className="text-lg font-semibold">
                Churn Probability: {(result.churn_probability * 100).toFixed(1)}%
              </p>
              <p className={`text-sm font-semibold ${getRiskColor(result.risk_level)}`}>
                Risk Level: {result.risk_level}
              </p>
              {/* <p className="text-sm text-muted-foreground">
                Will churn soon: {result.will_churn_soon ? 'Yes' : 'No'}
              </p> */}
            </div>

            {/* Feature Drivers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <h4 className="font-semibold text-sm mb-3 text-red-600">
                  Churn Drivers
                </h4>
                <ul className="space-y-2 text-sm">
                  {result.top_positive_factors.map((f: any, i: number) => (
                    <li key={i} className="flex justify-between">
                      <span>{formatFeatureName(f.feature)}</span>
                      <span className="text-red-600 font-medium">
                        +{f.impact.toFixed(3)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-3 text-green-600">
                  Retention Signals
                </h4>
                <ul className="space-y-2 text-sm">
                  {result.top_negative_factors.map((f: any, i: number) => (
                    <li key={i} className="flex justify-between">
                      <span>{formatFeatureName(f.feature)}</span>
                      <span className="text-green-600 font-medium">
                        {f.impact.toFixed(3)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        )}

      </CardContent>
    </Card>
  );
}
