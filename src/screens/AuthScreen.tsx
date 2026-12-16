import React, { useState } from 'react';
import { useCafe } from '../context/CafeContext';
import { MAJU_LOGO_URL } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export function AuthScreen() {
  const { user, updateUser, navigate, showToast } = useCafe();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [signinEmail, setSigninEmail] = useState(user.email);
  const [signinPass, setSigninPass] = useState('roastery2026');
  const [showSigninPass, setShowSigninPass] = useState(false);

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPass, setSignupPass] = useState('');
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [referralCode, setReferralCode] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = signinEmail.includes('maya')
      ? 'Maya Lin'
      : user.name || 'Sarah Jenkins';
    updateUser({
      name: displayName,
      email: signinEmail.trim() || user.email,
      isSignedIn: true,
    });
    showToast(`Welcome back to Maju Cafe, ${displayName.split(' ')[0]}! ☕`);
    navigate('home-menu');
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    const name = signupName.trim() || 'Maya Lin';
    const bonus = referralCode.trim() ? 50 : 25;
    updateUser({
      name,
      email: signupEmail.trim() || 'maya@artisancoffee.org',
      beans: user.beans + bonus,
      isSignedIn: true,
    });
    showToast(`Account created! +${bonus} Maju Beans added to your rewards.`);
    navigate('home-menu');
  };

  const handleSocialLogin = (provider: string) => {
    updateUser({ isSignedIn: true });
    showToast(`Signed in with ${provider}`);
    navigate('home-menu');
  };

  return (
    <div className="w-full max-w-md mx-auto px-margin-mobile py-space-md flex flex-col gap-space-lg pb-12">
      {/* Back to Storefront bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('home-menu')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-primary text-[12px] font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>Back to Menu</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('admin-dashboard')}
          className="text-[12px] font-semibold text-secondary hover:underline cursor-pointer"
        >
          Admin Portal
        </button>
      </div>

      {/* Brand Hero & Welcome Card */}
      <div className="relative overflow-hidden bg-surface-container-low rounded-2xl p-space-lg text-center shadow-sm flex flex-col items-center">
        <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-secondary-fixed opacity-40 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-tertiary-fixed opacity-30 blur-2xl pointer-events-none" />

        <div className="relative mb-space-sm p-1 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center">
          <SafeImage
            src={MAJU_LOGO_URL}
            alt="Maju Cafe Logo"
            className="w-20 h-20 rounded-full object-cover"
          />
        </div>
        <div className="flex items-center gap-space-2xs mb-space-2xs text-secondary">
          <span className="material-symbols-outlined material-symbols-filled text-[18px]">
            local_cafe
          </span>
          <span className="text-[12px] font-semibold tracking-wider uppercase">
            Artisanal Neighborhood Roastery
          </span>
        </div>
        <h1 className="font-display text-[26px] leading-[34px] font-bold text-on-surface tracking-tight mb-space-2xs">
          Welcome to Maju Cafe
        </h1>
        <p className="text-[14px] text-on-surface-variant max-w-xs">
          Fresh brews &amp; artisanal bites delivered to your door with warmth and care.
        </p>

        <div className="mt-space-md inline-flex items-center gap-space-xs bg-surface-container-lowest px-space-sm py-1.5 rounded-full shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-secondary" />
          <span className="text-[11px] font-bold text-on-surface">
            Order ahead &amp; collect free beans on every cup
          </span>
        </div>
      </div>

      {/* Interactive Segmented Mode Selector */}
      <div className="bg-surface-container p-1 rounded-full flex shadow-sm relative">
        <button
          type="button"
          onClick={() => setMode('signin')}
          className={`flex-1 py-2 rounded-full text-[14px] font-semibold transition-all duration-200 flex items-center justify-center gap-space-xs cursor-pointer ${
            mode === 'signin'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">lock_open</span>
          <span>Sign In</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`flex-1 py-2 rounded-full text-[14px] font-semibold transition-all duration-200 flex items-center justify-center gap-space-xs cursor-pointer ${
            mode === 'signup'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">badge</span>
          <span>Create Account</span>
        </button>
      </div>

      {/* Form Container */}
      <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col gap-space-md">
        {mode === 'signin' ? (
          <form onSubmit={handleSignIn} className="flex flex-col gap-space-md">
            <div className="flex flex-col gap-space-2xs">
              <label className="text-[12px] font-semibold text-on-surface">
                Email or Mobile Number
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  mail
                </span>
                <input
                  value={signinEmail}
                  onChange={(e) => setSigninEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-low text-on-surface rounded-xl text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                  placeholder="barista@majucafe.com"
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col gap-space-2xs">
              <div className="flex justify-between items-center">
                <label className="text-[12px] font-semibold text-on-surface">Password</label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset link sent to your email')}
                  className="text-[11px] font-bold text-secondary hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  key
                </span>
                <input
                  value={signinPass}
                  onChange={(e) => setSigninPass(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-surface-container-low text-on-surface rounded-xl text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                  placeholder="••••••••"
                  type={showSigninPass ? 'text' : 'password'}
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowSigninPass((v) => !v)}
                  className="absolute right-3.5 text-outline hover:text-on-surface focus:outline-none p-1 flex items-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showSigninPass ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <label className="flex items-center gap-space-xs cursor-pointer py-1 select-none">
              <input defaultChecked className="w-4 h-4 rounded text-primary accent-primary cursor-pointer" type="checkbox" />
              <span className="text-[12px] text-on-surface">
                Remember me on this roastery kiosk
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-display text-[16px] font-semibold shadow-md hover:bg-primary-container transition-all flex items-center justify-center gap-space-xs active:scale-[0.99] cursor-pointer"
            >
              <span>Sign In to Maju Cafe</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignUp} className="flex flex-col gap-space-md">
            <div className="flex flex-col gap-space-2xs">
              <label className="text-[12px] font-semibold text-on-surface">Full Name</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  person
                </span>
                <input
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-low text-on-surface rounded-xl text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                  placeholder="Maya Lin"
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col gap-space-2xs">
              <label className="text-[12px] font-semibold text-on-surface">Email Address</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  alternate_email
                </span>
                <input
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-low text-on-surface rounded-xl text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                  placeholder="maya@artisancoffee.org"
                  type="email"
                />
              </div>
            </div>

            <div className="flex flex-col gap-space-2xs">
              <label className="text-[12px] font-semibold text-on-surface">Create Password</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  lock
                </span>
                <input
                  value={signupPass}
                  onChange={(e) => setSignupPass(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-surface-container-low text-on-surface rounded-xl text-[14px] placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                  placeholder="At least 8 warm characters"
                  type={showSignupPass ? 'text' : 'password'}
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowSignupPass((v) => !v)}
                  className="absolute right-3.5 text-outline hover:text-on-surface focus:outline-none p-1 flex items-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showSignupPass ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-space-2xs">
              <div className="flex justify-between items-center">
                <label className="text-[12px] font-semibold text-on-surface">Referral Code</label>
                <span className="text-[11px] text-on-surface-variant font-normal">Optional</span>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  card_giftcard
                </span>
                <input
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-surface-container-low text-on-surface rounded-xl text-[14px] uppercase tracking-wider placeholder:normal-case placeholder:tracking-normal placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                  placeholder="e.g. MORNINGBREW"
                  type="text"
                />
              </div>
              <span className="text-[12px] text-secondary flex items-center gap-1 mt-0.5">
                <span className="material-symbols-outlined text-[14px]">stars</span>
                <span>Get 50 bonus Maju Coffee Beans on your first pour!</span>
              </span>
            </div>

            <label className="flex items-start gap-space-xs cursor-pointer py-1 select-none">
              <input
                defaultChecked
                className="mt-1 w-4 h-4 rounded text-secondary-container accent-secondary cursor-pointer"
                required
                type="checkbox"
              />
              <span className="text-[12px] text-on-surface-variant">
                I agree to Maju Cafe's{' '}
                <span className="text-on-surface font-semibold">Terms</span> &amp; crave aromatic
                updates.
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-secondary text-on-secondary font-display text-[16px] font-semibold shadow-md hover:bg-on-secondary-fixed-variant transition-all flex items-center justify-center gap-space-xs active:scale-[0.99] cursor-pointer"
            >
              <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                loyalty
              </span>
              <span>Join Maju Rewards &amp; Sip</span>
            </button>
          </form>
        )}

        {/* Soft Visual Divider */}
        <div className="relative my-space-xs flex items-center justify-center">
          <div className="w-full h-px bg-surface-variant" />
          <span className="absolute bg-surface-container-lowest px-space-sm text-[11px] font-bold text-outline uppercase tracking-wider">
            or continue with
          </span>
        </div>

        {/* Social Quick Login Stack */}
        <div className="flex flex-col gap-space-xs">
          <button
            type="button"
            onClick={() => handleSocialLogin('Google')}
            className="w-full py-3 px-space-md rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[14px] font-semibold transition-colors flex items-center justify-center gap-space-sm cursor-pointer"
          >
            <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            <span>Continue with Google</span>
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin('Apple')}
            className="w-full py-3 px-space-md rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[14px] font-semibold transition-colors flex items-center justify-center gap-space-sm cursor-pointer"
          >
            <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.65-.79 1.1-1.89.98-2.99-1 .04-2.14.67-2.82 1.46-.59.68-1.12 1.8-1 2.87 1.11.09 2.19-.55 2.84-1.34z" />
            </svg>
            <span>Continue with Apple</span>
          </button>
        </div>
      </div>

      {/* Cafe Delight Footer Guarantee */}
      <div className="text-center flex flex-col items-center gap-space-2xs pb-space-sm text-on-surface-variant">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[16px] text-tertiary-container">eco</span>
          <span className="text-[12px] font-semibold text-on-surface">
            100% Single Origin &amp; Fair Trade Beans
          </span>
        </div>
        <p className="text-[12px] text-outline">
          Need quick assistance? Reach out to{' '}
          <button
            type="button"
            onClick={() => navigate('help-support')}
            className="text-secondary underline cursor-pointer"
          >
            roaster@majucafe.com
          </button>
        </p>
      </div>
    </div>
  );
}
