import React, { useState } from 'react';
import { Eye, EyeOff, ShieldAlert, X, CheckCircle, ArrowLeft } from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- HELPER COMPONENTS (ICONS) ---

const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
    </svg>
);


// --- TYPE DEFINITIONS ---

export interface Testimonial {
  avatarSrc: string;
  name: string;
  handle: string;
  text: string;
}

interface SignInPageProps {
  isLoading?: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
  heroImageSrc?: string;
  testimonials?: Testimonial[];
  onSignIn?: (event: React.FormEvent<HTMLFormElement>) => void;
  onGoogleSignIn?: () => void;
  onResetPassword?: () => void;
  onResetSuccess?: (email: string) => void;
  onCreateAccount?: () => void;
  onBack?: () => void;
}

// --- SUB-COMPONENTS ---

const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-stone-800 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-500/70 focus-within:bg-amber-500/10">
    {children}
  </div>
);

const TestimonialCard = ({ testimonial, delay }: { testimonial: Testimonial, delay: string }) => (
  <div className={cn(`animate-testimonial ${delay} flex items-start gap-3 rounded-3xl bg-stone-900/40 backdrop-blur-xl border border-white/10 p-5 w-64`)}>
    <img src={testimonial.avatarSrc} className="h-10 w-10 object-cover rounded-2xl" alt="avatar" referrerPolicy="no-referrer" />
    <div className="text-sm leading-snug">
      <p className="flex items-center gap-1 font-medium text-white">{testimonial.name}</p>
      <p className="text-stone-500">{testimonial.handle}</p>
      <p className="mt-1 text-stone-300">{testimonial.text}</p>
    </div>
  </div>
);

const ResetPasswordModal = ({ isOpen, onClose, onReset }: { isOpen: boolean, onClose: () => void, onReset: (email: string) => void }) => {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-[2rem] p-8 shadow-2xl animate-element">
        <div className="flex justify-between items-start mb-6">
          <div className="size-12 rounded-xl bg-amber-600 flex items-center justify-center text-white">
            <ShieldAlert className="size-6" />
          </div>
          <button onClick={onClose} className="text-stone-500 hover:text-white transition-colors">
            <X className="size-6" />
          </button>
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Reset Password</h2>
              <p className="text-stone-400 text-sm">Enter your email address and we'll send you a verification code to reset your password.</p>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Email Address</label>
              <GlassInputWrapper>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com" 
                  className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none text-white" 
                />
              </GlassInputWrapper>
            </div>
            <button 
              onClick={() => { if(email) setStep(2); }}
              className="w-full rounded-2xl bg-amber-600 py-4 font-bold text-white hover:bg-amber-700 transition-all shadow-lg shadow-amber-900/20"
            >
              Send Verification Code
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <div className="size-16 rounded-full bg-amber-600/20 text-amber-500 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="size-8" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Check your email</h2>
              <p className="text-stone-400 text-sm">We've sent a 6-digit verification code to <span className="text-white font-medium">{email}</span>. Please enter it below to continue.</p>
            </div>
            <div className="flex justify-between gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <input
                  key={i}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  className="flex-1 h-14 rounded-xl border border-stone-800 bg-stone-950 text-center text-xl font-bold text-white focus:outline-none focus:border-amber-500 transition-colors"
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !(e.target as HTMLInputElement).value) {
                      const prev = (e.target as HTMLElement).parentElement?.children[i - 1] as HTMLInputElement | undefined;
                      prev?.focus();
                    }
                  }}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(-1);
                    e.target.value = val;
                    if (val) {
                      const next = (e.target as HTMLElement).parentElement?.children[i + 1] as HTMLInputElement | undefined;
                      next?.focus();
                    }
                  }}
                />
              ))}
            </div>
            <button 
              onClick={() => { onReset(email); onClose(); }}
              className="w-full rounded-2xl bg-amber-600 py-4 font-bold text-white hover:bg-amber-700 transition-all shadow-lg shadow-amber-900/20"
            >
              Verify & Reset
            </button>
            <p className="text-center text-xs text-stone-500">
              Didn't receive the code? <button className="text-amber-500 hover:underline">Resend code</button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

export const SignInPage: React.FC<SignInPageProps> = ({
  isLoading = false,
  title = <span className="font-light text-white tracking-tighter">Welcome Back</span>,
  description = "Access your PRC Shop account and continue your coffee journey",
  heroImageSrc,
  testimonials = [],
  onSignIn,
  onGoogleSignIn,
  onResetPassword,
  onResetSuccess,
  onCreateAccount,
  onBack,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isResetOpen, setIsResetOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0c0a09] w-full overflow-x-hidden">
      <ResetPasswordModal 
        isOpen={isResetOpen} 
        onClose={() => setIsResetOpen(false)} 
        onReset={(email) => {
          onResetSuccess?.(email);
        }} 
      />

      {/* Left column: sign-in form */}
      <section className="flex-1 flex items-center justify-center p-6 md:p-8 relative">
        <button 
          onClick={onBack}
          className="fixed top-4 left-4 md:top-8 md:left-8 z-50 size-10 md:size-12 flex items-center justify-center rounded-xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-stone-500 hover:text-white hover:border-amber-500/50 transition-all duration-300 group"
          title="Back to Shop"
        >
          <ArrowLeft className="size-5 md:size-6 group-hover:-translate-x-1 transition-transform" />
        </button>
        
        <div className="w-full max-w-md pt-12 md:pt-0">
          <div className="flex flex-col gap-6">
            <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight text-white">{title}</h1>
            <p className="animate-element animate-delay-200 text-stone-400">{description}</p>

            <form className="space-y-5" onSubmit={onSignIn}>
              <div className="animate-element animate-delay-300">
                <label className="text-sm font-medium text-stone-500 ml-1">Email Address</label>
                <GlassInputWrapper>
                  <input name="email" type="email" placeholder="Enter your email address" className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none text-white" required />
                </GlassInputWrapper>
              </div>

              <div className="animate-element animate-delay-400">
                <label className="text-sm font-medium text-stone-500 ml-1">Password</label>
                <GlassInputWrapper>
                  <div className="relative">
                    <input name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" className="w-full bg-transparent text-sm p-4 pr-12 rounded-2xl focus:outline-none text-white" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-3 flex items-center">
                      {showPassword ? <EyeOff className="w-5 h-5 text-stone-500 hover:text-white transition-colors" /> : <Eye className="w-5 h-5 text-stone-500 hover:text-white transition-colors" />}
                    </button>
                  </div>
                </GlassInputWrapper>
              </div>

              <div className="animate-element animate-delay-500 flex items-center justify-between text-sm">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="rememberMe" className="rounded border-stone-800 bg-stone-950 text-amber-600 focus:ring-amber-600" />
                  <span className="text-stone-300">Keep me signed in</span>
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); setIsResetOpen(true); }} className="hover:underline text-amber-500 transition-colors">Reset password</a>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="animate-element animate-delay-600 w-full rounded-2xl bg-amber-600 py-4 font-medium text-white hover:bg-amber-700 disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Signing In…
                  </>
                ) : 'Sign In'}
              </button>
            </form>

            <p className="animate-element animate-delay-900 text-center text-sm text-stone-500">
              New to PRC Shop? <a href="#" onClick={(e) => { e.preventDefault(); onCreateAccount?.(); }} className="text-amber-500 hover:underline transition-colors">Create Account</a>
            </p>
          </div>
        </div>
      </section>

      {/* Right column: hero image + testimonials */}
      {heroImageSrc && (
        <section className="hidden md:block flex-1 relative p-4">
          <div className="animate-slide-right animate-delay-300 absolute inset-4 rounded-[2.5rem] bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${heroImageSrc})` }}>
            <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/60"></div>
          </div>
          {testimonials.length > 0 && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 px-8 w-full justify-center">
              <TestimonialCard testimonial={testimonials[0]} delay="animate-delay-1000" />
              {testimonials[1] && <div className="hidden xl:flex"><TestimonialCard testimonial={testimonials[1]} delay="animate-delay-1200" /></div>}
              {testimonials[2] && <div className="hidden 2xl:flex"><TestimonialCard testimonial={testimonials[2]} delay="animate-delay-1400" /></div>}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
