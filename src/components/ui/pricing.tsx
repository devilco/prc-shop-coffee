'use client';

import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Slider } from '@/src/components/ui/slider';
import { Badge } from '@/src/components/ui/badge';

export interface InteractivePricingCardProps {
  planName: string;
  planDescription: string;
  pricePerUnit: number;
  unitName: string;
  minUnits: number;
  maxUnits: number;
  initialUnits: number;
  features: string[];
  ctaText: string;
  currency?: string;
  className?: string;
  highlighted?: boolean;
  onCtaClick?: () => void;
}

export function InteractivePricingCard({
  planName,
  planDescription,
  pricePerUnit,
  unitName,
  minUnits,
  maxUnits,
  initialUnits,
  features,
  ctaText,
  currency = '$',
  className,
  highlighted = false,
  onCtaClick,
}: InteractivePricingCardProps) {
  const [units, setUnits] = React.useState(initialUnits);
  const totalPrice = (units * pricePerUnit).toFixed(2);

  return (
    <Card
      className={cn(
        'flex w-full max-w-sm flex-col bg-stone-900/40 backdrop-blur-xl border-stone-800 transition-all duration-300',
        highlighted ? 'border-amber-500/50 shadow-2xl shadow-amber-900/10 scale-105 z-10' : 'hover:border-stone-700',
        className
      )}
    >
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl text-white">{planName}</CardTitle>
          {highlighted && <Badge variant="default" className="bg-amber-600">Popular</Badge>}
        </div>
        <CardDescription className="text-stone-400">{planDescription}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="mb-6 text-center">
          <span className="text-5xl font-bold text-white">
            {currency}
            {totalPrice}
          </span>
          <span className="text-stone-500 ml-1">/month</span>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm font-medium">
              <span className="text-stone-300">{`${units} ${unitName}${units > 1 ? 's' : ''}`}</span>
              <span className="text-amber-500">
                {currency}
                {pricePerUnit}/{unitName}
              </span>
            </div>
            <Slider
              value={[units]}
              onValueChange={(value) => setUnits(value[0])}
              min={minUnits}
              max={maxUnits}
              step={1}
              aria-label={`Select number of ${unitName}s`}
            />
          </div>

          <ul className="space-y-3 text-sm">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className="flex size-5 items-center justify-center rounded-full bg-amber-600/20 text-amber-500">
                  <Check className="h-3 w-3" />
                </div>
                <span className="text-stone-300">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="pt-4">
        <Button 
          className={cn(
            "w-full h-12 rounded-xl font-bold transition-all duration-300",
            highlighted ? "bg-amber-600 hover:bg-amber-700 text-white" : "bg-stone-800 hover:bg-stone-700 text-stone-100"
          )}
          size="lg"
          onClick={onCtaClick}
        >
          {ctaText}
        </Button>
      </CardFooter>
    </Card>
  );
}
