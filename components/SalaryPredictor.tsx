'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const API_URL = 'https://backendforml-4llg.onrender.com/salary/predict';
const formatFeatureName = (feature: string) => {
    if (feature.includes("Experience^2")) return "Experience (Diminishing Effect)";
    if (feature.includes("Experience")) return "Experience";
    if (feature.includes("Age")) return "Age";
    if (feature.includes("Education")) return "Education Level";
  
    if (feature.includes("Location_")) {
      return "Location (" + feature.split("Location_")[1] + ")";
    }
  
    if (feature.includes("Job_Title_")) {
      return "Job Title (" + feature.split("Job_Title_")[1] + ")";
    }
  
    return feature;
  };
  
export default function SalaryPredictor() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const [form, setForm] = useState({
    Education: 'Master',
    Experience: 10,
    Location: 'Urban',
    Job_Title: 'Manager',
    Age: 35,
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
        <CardTitle>Salary Prediction</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <Label>Highest Education</Label>
            <select
              className="w-full border rounded-md p-2 bg-background"
              value={form.Education}
              onChange={(e) => handleChange('Education', e.target.value)}
            >
              <option>High School</option>
              <option>Bachelor</option>
              <option>Master</option>
              <option>PhD</option>
            </select>
          </div>

          <div>
            <Label>Experience (Years)</Label>
            <Input
              type="number"
              value={form.Experience}
              onChange={(e) => handleChange('Experience', Number(e.target.value))}
            />
          </div>

          <div>
            <Label>Age</Label>
            <Input
              type="number"
              value={form.Age}
              onChange={(e) => handleChange('Age', Number(e.target.value))}
            />
          </div>

          <div>
            <Label>Location</Label>
            <select
              className="w-full border rounded-md p-2 bg-background"
              value={form.Location}
              onChange={(e) => handleChange('Location', e.target.value)}
            >
              <option>Urban</option>
              <option>Suburban</option>
              <option>Rural</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <Label>Job Title</Label>
            <select
              className="w-full border rounded-md p-2 bg-background"
              value={form.Job_Title}
              onChange={(e) => handleChange('Job_Title', e.target.value)}
            >
              <option>Manager</option>
              <option>Director</option>
              <option>Engineer</option>
              <option>Analyst</option>
              <option>Consultant</option>
            </select>
          </div>

        </div>

        <Button onClick={handleSubmit} disabled={loading} className="w-full">
          {loading ? 'Predicting...' : 'Predict Salary'}
        </Button>

        {error && <p className="text-sm text-red-500">{error}</p>}

        {result && (
  <div className="space-y-6 mt-6">
    <Separator />

    <div>
      <p className="text-lg font-semibold">
        Predicted Salary: ${result.predicted_salary.toLocaleString()}
      </p>
      <p className="text-sm text-muted-foreground">
        95% Confidence Range: $
        {Math.round(result.confidence_range.lower).toLocaleString()} – $
        {Math.round(result.confidence_range.upper).toLocaleString()}
      </p>
    </div>

    {/* Metrics */}
    <div className="grid grid-cols-3 gap-4 text-center">
      <div className="bg-muted/40 p-3 rounded-md">
        <p className="text-xs text-muted-foreground">MAE</p>
        <p className="font-semibold">
          ${result.model_metrics.mae.toLocaleString()}
        </p>
      </div>
      <div className="bg-muted/40 p-3 rounded-md">
        <p className="text-xs text-muted-foreground">RMSE</p>
        <p className="font-semibold">
          ${result.model_metrics.rmse.toLocaleString()}
        </p>
      </div>
      <div className="bg-muted/40 p-3 rounded-md">
        <p className="text-xs text-muted-foreground">R²</p>
        <p className="font-semibold">
          {result.model_metrics.r2_score}
        </p>
      </div>
    </div>

    {/* Feature Impacts */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div>
        <h4 className="font-semibold text-sm mb-3 text-green-600">
          Positive Factors
        </h4>
        <ul className="space-y-2 text-sm">
          {result.top_positive_factors.map((f: any, i: number) => (
            <li key={i} className="flex justify-between">
              <span>{formatFeatureName(f.feature)}</span>
              <span className="text-green-600 font-medium">
                +${Math.abs(f.approx_salary_impact).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-sm mb-3 text-red-600">
          Negative Factors
        </h4>
        <ul className="space-y-2 text-sm">
          {result.top_negative_factors.map((f: any, i: number) => (
            <li key={i} className="flex justify-between">
              <span>{formatFeatureName(f.feature)}</span>
              <span className="text-red-600 font-medium">
                -${Math.abs(f.approx_salary_impact).toLocaleString()}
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
