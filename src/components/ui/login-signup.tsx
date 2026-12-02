"use client";

import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/src/components/ui/card";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { BarChart, Code, Eye, EyeOff, User, Coffee, ArrowLeft } from "lucide-react";
import React, { useState } from "react";

const Logo = () => (
    <div className="flex size-12 items-center justify-center rounded-xl bg-amber-600 text-white">
        <Coffee className="size-7" />
    </div>
);

interface SignupFormProps {
  isLoading?: boolean;
    onSignInClick?: () => void;
    onTermsClick?: () => void;
    onSignupSubmit?: (data: any) => void;
    onBack?: () => void;
}

export default function SignupForm({ onSignInClick, onTermsClick, onSignupSubmit, onBack, isLoading }: SignupFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!termsAccepted) {
        setTermsError(true);
        return;
      }
      setTermsError(false);
      const formData = new FormData(e.currentTarget as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());
      onSignupSubmit?.(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0c0a09] p-6 relative overflow-x-hidden">
      <button 
        onClick={onBack}
        className="fixed top-4 left-4 md:top-8 md:left-8 z-50 size-10 md:size-12 flex items-center justify-center rounded-xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-stone-500 hover:text-white hover:border-amber-500/50 transition-all duration-300 group"
        title="Back to Shop"
      >
        <ArrowLeft className="size-5 md:size-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      <div className="w-full max-w-md pt-12 md:pt-0">
        <Card className="border-stone-800 shadow-2xl pb-0 bg-stone-900/40 backdrop-blur-xl">
          <CardHeader className="flex flex-col items-center space-y-4 pb-4 pt-8">
            <Logo />
            <div className="space-y-1 flex flex-col items-center">
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Create an account
              </h2>
              <p className="text-stone-500 text-sm">
                Join PRC Shop and start your coffee journey.
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-8 py-6">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                <Label htmlFor="role">Your Role</Label>
                <Select name="role" defaultValue="enthusiast">
                    <SelectTrigger
                    id="role"
                    className="[&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_svg]:shrink-0"
                    >
                    <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="enthusiast">
                        <User size={16} aria-hidden="true" />
                        <span className="truncate">Coffee Enthusiast</span>
                    </SelectItem>
                    <SelectItem value="barista">
                        <Code size={16} aria-hidden="true" />
                        <span className="truncate">Professional Barista</span>
                    </SelectItem>
                    <SelectItem value="roaster">
                        <BarChart size={16} aria-hidden="true" />
                        <span className="truncate">Master Roaster</span>
                    </SelectItem>
                    </SelectContent>
                </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" name="firstName" placeholder="Jane" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" name="lastName" placeholder="Doe" required />
                </div>
                </div>

                <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" name="email" type="email" placeholder="jane@example.com" required />
                </div>

                <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                    <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="pr-12"
                    placeholder="••••••••"
                    required
                    />
                    <button
                    type="button"
                    className="absolute right-0 top-0 h-full px-4 text-stone-500 hover:text-white transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                    >
                    {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                    ) : (
                        <Eye className="h-5 w-5" />
                    )}
                    </button>
                </div>
                </div>

                <div className="space-y-1">
                <div className="flex items-center space-x-3">
                  {/* Use a real hidden checkbox for native form validation, paired with Radix for styling */}
                  <Checkbox
                    id="terms"
                    checked={termsAccepted}
                    onCheckedChange={(checked) => {
                      setTermsAccepted(checked === true);
                      if (checked) setTermsError(false);
                    }}
                    className={termsError ? "border-rose-500" : ""}
                  />
                  <label htmlFor="terms" className="text-xs text-stone-500 leading-none cursor-pointer">
                      I agree to the{" "}
                      <button 
                          type="button"
                          onClick={(e) => { e.preventDefault(); onTermsClick?.(); }} 
                          className="text-amber-500 hover:underline"
                      >
                      Terms
                      </button>{" "}
                      and{" "}
                      <button 
                          type="button"
                          onClick={(e) => { e.preventDefault(); onTermsClick?.(); }} 
                          className="text-amber-500 hover:underline"
                      >
                      Conditions
                      </button>
                  </label>
                </div>
                {termsError && (
                  <p className="text-xs text-rose-400 ml-7">You must accept the Terms and Conditions to continue.</p>
                )}
                </div>

                <Button type="submit" disabled={isLoading} className="w-full h-12 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Creating Account…
                    </>
                  ) : 'Create free account'}
                </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-stone-800 !py-6">
            <p className="text-center text-sm text-stone-500">
              Already have an account?{" "}
              <button onClick={onSignInClick} className="text-amber-500 hover:underline font-medium">
                Sign in
              </button>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
