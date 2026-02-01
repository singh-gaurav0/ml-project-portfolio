'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const API_URL = 'https://backendforml-4llg.onrender.com/house-price/predict';

export default function HousePricePredictor() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const [form, setForm] = useState({
    number_of_bedrooms: 4,
    number_of_bathrooms: 3.25,
    living_area: 2730,
    lot_area: 54014,
    number_of_floors: 1,
    condition_of_the_house: 3,
    grade_of_the_house: 9,
    Area_of_the_house_excluding_basement: 1560,
    Area_of_the_basement: 1170,
    living_area_renov: 2730,
    lot_area_renov: 111274,
    Number_of_schools_nearby: 1,
    Distance_from_the_airport: 70,
    built_year: 2007,
    renovation_year: 0,
    waterfront_present: 0,
    number_of_views: 0,
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: Number(value) });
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
        <CardTitle>House Price Prediction</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        {/* Required Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['number_of_bedrooms', 'Bedrooms'],
            ['number_of_bathrooms', 'Bathrooms'],
            ['living_area', 'Living Area (sq ft)'],
            ['lot_area', 'Lot Area'],
            ['number_of_floors', 'Floors'],
            ['condition_of_the_house', 'Condition (1–5)'],
            ['grade_of_the_house', 'Grade (1–13)'],
            ['built_year', 'Built Year'],
            ['Distance_from_the_airport', 'Distance to Airport'],
          ].map(([key, label]) => (
            <div key={key}>
              <Label>{label}</Label>
              <Input
                type="number"
                value={(form as any)[key]}
                onChange={(e) => handleChange(key, e.target.value)}
              />
            </div>
          ))}
        </div>

        <Separator />

        {/* Optional Inputs */}
        <div>
          <h4 className="text-sm font-semibold mb-2">Optional Features</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ['renovation_year', 'Renovation Year (0 if none)'],
              ['Area_of_the_basement', 'Basement Area'],
              ['living_area_renov', 'Renovated Living Area'],
              ['lot_area_renov', 'Renovated Lot Area'],
              ['Number_of_schools_nearby', 'Schools Nearby'],
              ['waterfront_present', 'Waterfront (0/1)'],
              ['number_of_views', 'Number of Views'],
            ].map(([key, label]) => (
              <div key={key}>
                <Label>{label}</Label>
                <Input
                  type="number"
                  value={(form as any)[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <Button onClick={handleSubmit} disabled={loading} className="w-full">
          {loading ? 'Predicting...' : 'Predict Price'}
        </Button>

        {error && <p className="text-sm text-red-500">{error}</p>}

        {/* Result */}
        {result && (
  <div className="space-y-6 mt-6">
    <Separator />

    {/* Prediction Summary */}
    <div>
      <p className="text-lg font-semibold">
        Predicted Price: $
        {Math.round(result.predicted_price).toLocaleString()}
      </p>
      <p className="text-sm text-muted-foreground">
        95% Confidence Range: $
        {Math.round(result.confidence_range.lower).toLocaleString()} – $
        {Math.round(result.confidence_range.upper).toLocaleString()}
      </p>
    </div>

    {/* Feature Impact */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div>
        <h4 className="font-semibold text-sm mb-3 text-green-600">
          Positive Factors
        </h4>
        <ul className="space-y-2 text-sm">
          {result.top_positive_factors.map((f: any, i: number) => (
            <li key={i} className="flex justify-between">
              <span>{f.feature}</span>
              <span className="text-green-600 font-medium">
                +${Math.abs(f.approx_price_impact).toLocaleString()}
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
              <span>{f.feature}</span>
              <span className="text-red-600 font-medium">
                -${Math.abs(f.approx_price_impact).toLocaleString()}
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
