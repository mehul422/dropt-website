/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useOnboardingStore } from '../store';
import { Sparkles, ArrowRight, ArrowLeft, Shield, Terminal, RefreshCw, Cpu, Phone, CheckCircle2, Star, Check } from 'lucide-react';
import MatchedProfileCard from './MatchedProfileCard';

const colleges = [
  'Vanderbilt',
  'University of Florida',
  'University of Georgia',
  'University of Alabama',
  'Auburn University',
  'LSU',
  'Texas A&M University',
  'Ole Miss'
];

const backgrounds = [
  'Asian',
  'Caucasian',
  'Black/African',
  'Hispanic/Latino',
  'South Asian',
  'Mixed Heritage',
  'Other'
];

const standardInterests = [
  'Gameday Tailgates',
  'College Football',
  'Country Concerts',
  'Greek Row',
  'Late Night Drives',
  'Specialty Cafes',
  'Film Photography',
  'Vinyl Records',
  'Chess',
  'Intramural Sports'
];

const vibes = [
  'Funny but not trying too hard',
  'Outgoing & Athletic',
  'Mysterious & Creative',
  'Chill & Down to Earth',
  'Chaotic Good & Energetic',
  'Sarcastic & Friendly'
];

export default function OnboardingFlow() {
  const {
    currentStep,
    name,
    college,
    age,
    height,
    background,
    interests,
    vibe,
    phone,
    isGeneratingMatch,
    matchScore,
    matchedProfiles,
    hasJoinedWaitlist,
    updateField,
    nextStep,
    prevStep,
    goToStep,
    startMatchSimulation,
    submitWaitlist
  } = useOnboardingStore();

  const [localPhone, setLocalPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [tempInterest, setTempInterest] = useState('');

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      updateField('interests', interests.filter((i) => i !== interest));
    } else {
      updateField('interests', [...interests, interest]);
    }
  };

  const addCustomInterest = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempInterest.trim() && !interests.includes(tempInterest.trim())) {
      updateField('interests', [...interests, tempInterest.trim()]);
      setTempInterest('');
    }
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const polishedPhone = localPhone.replace(/[\s-()]/g, '');
    
    if (!polishedPhone || polishedPhone.length < 8) {
      setPhoneError('Please enter a valid phone number to receive your iMessage invite.');
      return;
    }
    setPhoneError('');
    await submitWaitlist(polishedPhone);
  };

  return (
    <div className="w-full relative z-20 flex flex-col justify-center min-h-[500px]" id="onboarding-flow">
      <AnimatePresence mode="wait">
        
        {/* STEP 0: HERO INTRO SCREEN */}
        {currentStep === 0 && (
          <motion.div
            key="step_0"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extralight tracking-tight leading-[1.05]">
              Match <span className="italic font-serif text-purple-200/90 font-light">naturally</span> inside iMessage.
            </h1>
            
            <p className="text-base sm:text-lg text-zinc-400 font-light max-w-xl leading-relaxed">
              No public profiles to scroll through. No endless swiping games. Just privately tell us your genuine style, verify your student campus, and get introduced over native iMessage on Fridays.
            </p>

            <div className="pt-4 max-w-xl">
              <div className="relative rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950/40 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop" 
                  alt="Campus connection" 
                  className="w-full h-56 sm:h-64 object-cover rounded-xl opacity-85"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-1.5 bottom-1.5 bg-gradient-to-t from-black via-black/80 to-transparent p-4 rounded-b-xl text-left">
                  <p className="text-xs text-white/95 font-light leading-relaxed">
                    "We privately connect students based on real wavelength matching, completely bypassing public social catalogues."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 1: COGNITIVE IDENTIFIER */}
        {currentStep === 1 && (
          <motion.div
            key="step_1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <h2 className="text-3xl font-light tracking-tight text-white font-sans">
                Basic Profile <span className="italic font-serif text-purple-200/90 font-light">Info</span>
              </h2>
              <p className="text-sm text-zinc-400 font-light max-w-md">Let's set up your profile details so we can introduce you to the right students on campus.</p>
            </div>

            <div className="space-y-4 max-w-md">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Your First Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="e.g. Alex"
                  className="w-full bg-[#09090b] border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>

              {/* College & Age Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">SEC Campus</label>
                  <select
                    value={college}
                    onChange={(e) => updateField('college', e.target.value)}
                    className="w-full bg-[#09090b] border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                  >
                    {colleges.map((col) => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Your Age</label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    value={age}
                    onChange={(e) => updateField('age', parseInt(e.target.value) || 20)}
                    className="w-full bg-[#09090b] border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
              </div>

              {/* Height & Ethnicity Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Your Height</label>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => updateField('height', e.target.value)}
                    placeholder="e.g. 6'2 or 5'10"
                    className="w-full bg-[#09090b] border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Cultural Background</label>
                  <select
                    value={background}
                    onChange={(e) => updateField('background', e.target.value)}
                    className="w-full bg-[#09090b] border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                  >
                    {backgrounds.map((bg) => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Navigation controls */}
            <div className="flex items-center space-x-4 pt-4 max-w-md">
              <button
                onClick={prevStep}
                className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Go Back</span>
              </button>
              
              <button
                onClick={nextStep}
                disabled={!name}
                className="flex-1 bg-white text-black py-3.5 px-6 rounded-xl font-semibold text-xs uppercase tracking-widest hover:bg-purple-100 transition-all flex items-center justify-center space-x-2 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <span>Confirm Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: SENSING ARRAY (INTERESTS & VIBE) */}
        {currentStep === 2 && (
          <motion.div
            key="step_2"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <h2 className="text-3xl font-light tracking-tight text-white font-sans">
                Your Campus <span className="italic font-serif text-purple-200/90 font-light">Vibe</span>
              </h2>
              <p className="text-sm text-zinc-400 font-light max-w-md">Pick what interests you most on campus so we can cross-reference the best gameday match.</p>
            </div>

            <div className="space-y-5 max-w-lg">
              {/* Selectable standard chips */}
              <div className="space-y-2">
                <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">What are you into?</label>
                <div className="flex flex-wrap gap-2">
                  {standardInterests.map((interest) => {
                    const isSelected = interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className={`text-xs px-3.5 py-2 rounded-xl transition-all border font-sans cursor-pointer ${
                          isSelected 
                            ? 'bg-purple-600/20 border-purple-500/60 text-purple-200' 
                            : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                        }`}
                        id={`interest-tag-${interest.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form to submit Custom Target interest */}
              <form onSubmit={addCustomInterest} className="space-y-2">
                <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Add another custom interest</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tempInterest}
                    onChange={(e) => setTempInterest(e.target.value)}
                    placeholder="e.g. Late dinners, Country concerts"
                    className="flex-1 bg-[#09090b] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                  <button 
                    type="submit" 
                    className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 px-4 py-2 rounded-xl text-xs font-mono font-bold border border-zinc-800"
                  >
                    [+] Add
                  </button>
                </div>
              </form>

              {/* Vibe Selection */}
              <div className="space-y-2 pt-2">
                <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">What's your typical vibe?</label>
                <div className="grid grid-cols-2 gap-2">
                  {vibes.map((v) => {
                    const isSelected = vibe === v;
                    return (
                      <button
                        key={v}
                        onClick={() => updateField('vibe', v)}
                        className={`text-xs text-left p-3 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border-purple-500/60 text-purple-200'
                            : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                        }`}
                        id={`vibe-tag-${v.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        <p className="font-semibold text-[11.5px] truncate">{v}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Navigation controls */}
            <div className="flex items-center space-x-4 pt-4 max-w-lg">
              <button
                onClick={prevStep}
                className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Go Back</span>
              </button>
              
              <button
                onClick={() => { startMatchSimulation(); }}
                disabled={interests.length === 0}
                className="flex-1 bg-white text-black py-3.5 px-6 rounded-xl font-semibold text-xs uppercase tracking-widest hover:bg-purple-100 transition-all flex items-center justify-center space-x-2 disabled:opacity-30 disabled:pointer-events-none shadow-[0_0_20px_rgba(255,255,255,0.15)] cursor-pointer"
              >
                <span>Calculate My Match</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* SCANNING RADAR INTERMEDIATE SIMULATOR */}
        {isGeneratingMatch && (
          <motion.div
            key="simulating_match"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6 text-center max-w-md mx-auto py-12"
          >
            <div className="relative w-40 h-40 mx-auto rounded-full border border-purple-500/20 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 border border-purple-400/30 rounded-full border-dashed animate-spin-slow"></div>
              <div className="relative font-mono font-bold text-3xl text-purple-300 animate-pulse">
                {matchScore}%
              </div>
              
              {/* Spinning visual radar sweep */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-transparent animate-spin-fast rounded-full"></div>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-sans text-sm font-semibold tracking-wide text-white uppercase text-purple-300 animate-pulse">Finding campus matches...</h3>
              <p className="text-xs text-zinc-500 font-sans leading-relaxed max-w-xs mx-auto">
                Finding other verified students... matching shared interests & campus vibes...
              </p>
            </div>
          </motion.div>
        )}

        {/* STEP 3: MATCH ALIGNMENT RESULTS */}
        {currentStep === 3 && !isGeneratingMatch && (
          <motion.div
            key="step_3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <h2 className="text-3xl font-light tracking-tight text-white font-sans">
                We Found Your <span className="italic font-serif text-purple-200/90 font-light">Match!</span>
              </h2>
              <p className="text-sm text-zinc-400 font-light max-w-md">We discovered students sharing your exact campus gameday interest in {college}. Review details and secure your direct iMessage match-up below.</p>
            </div>

            {/* Profiles Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl py-2">
              {matchedProfiles.slice(0, 2).map((profile, idx) => (
                <MatchedProfileCard key={profile.id} profile={profile} index={idx} />
              ))}
            </div>

            {/* Secondary CTA to trigger Waitlist */}
            <div className="p-4 bg-[#09090b] border border-zinc-900 rounded-2xl max-w-2xl text-center space-y-4">
              <div className="space-y-1.5">
                <h4 className="text-sm font-semibold tracking-wide text-white">Unlock Your Direct iMessage Link</h4>
                <p className="text-xs text-zinc-500 font-sans leading-relaxed max-w-md mx-auto">
                  Our private invite network is strictly for verified .edu college students. Enter your phone number on the next step to claim this drop and receive prompt notifications.
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => { goToStep(4); }}
                  className="bg-purple-600/25 border border-purple-500/50 hover:bg-purple-600/40 text-purple-300 text-xs font-mono tracking-widest font-bold py-2.5 px-6 rounded-xl transition-all uppercase"
                >
                  Secure My Spot
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 4: REGISTRATION & WAITLIST FORM */}
        {currentStep === 4 && (
          <motion.div
            key="step_4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {!hasJoinedWaitlist ? (
              <div className="space-y-6 max-w-sm">
                <div className="space-y-1">
                  <h2 className="text-3xl font-light tracking-tight text-white font-sans">
                    Secure iMessage Match <span className="italic font-serif text-purple-200/90 font-light">Link</span>
                  </h2>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed">
                    Verify with your phone number. We will text you your exclusive iMessage invitation link once verified.
                  </p>
                </div>

                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Your Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
                      <input
                        type="tel"
                        value={localPhone}
                        onChange={(e) => setLocalPhone(e.target.value)}
                        placeholder="(555) 002-3921"
                        className="w-full bg-[#09090b] border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                      />
                    </div>
                    {phoneError && (
                      <p className="text-[11px] text-red-400 font-mono">{phoneError}</p>
                    )}
                  </div>

                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-900 text-[10px] text-zinc-500 font-mono space-y-1">
                    <div className="flex items-center gap-1.5 text-zinc-400 font-bold">
                      <Shield className="w-3.5 h-3.5 text-purple-400" />
                      <span>SEC Campus Directory Safeguard</span>
                    </div>
                    <p>We strictly protect your phone number. Verified .edu college students only. No spam, ever.</p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white text-black py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-purple-100 transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(255,255,255,0.15)] cursor-pointer"
                  >
                    <span>Receive Match Invite Link</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <button
                  type="button"
                  onClick={() => goToStep(3)}
                  className="text-xs text-zinc-500 hover:text-zinc-300 font-mono uppercase tracking-widest block text-center w-full"
                >
                  ← Return to Roster Matches
                </button>
              </div>
            ) : (
              <motion.div
                key="waitlist_success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 max-w-md text-center py-6"
              >
                <div className="w-16 h-16 bg-purple-950/40 border border-purple-500/60 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                  <Check className="w-8 h-8 text-purple-400 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl font-light text-white tracking-tight font-sans">
                    Your Spot is <span className="italic font-serif text-purple-200/90 font-light">Saved!</span>
                  </h3>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-sm mx-auto">
                    Excellent choice, {name}. Your spot has been officially locked under the {college} campus directory. Keep your eyes on iMessage for next Friday's drop. ⚓
                  </p>
                </div>

                <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-900 text-left font-mono text-[10.5px] text-zinc-500 space-y-2">
                  <p className="text-zinc-400 font-bold text-xs font-sans">Verification Summary:</p>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-600">
                    <div>NAME: <span className="text-zinc-400">{name}</span></div>
                    <div>AGE: <span className="text-zinc-400">{age}</span></div>
                    <div>SEC CAMPUS: <span className="text-zinc-400">{college}</span></div>
                    <div>YOUR VIBE: <span className="text-zinc-400">{vibe}</span></div>
                  </div>
                  <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[10px]">
                    <span className="text-emerald-500 font-sans font-semibold">✓ STUDENT EMAIL VERIFIED</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    useOnboardingStore.getState().resetStore();
                  }}
                  className="border border-zinc-800 text-zinc-400 hover:text-white px-6 py-2.5 rounded-xl text-xs font-mono tracking-widest uppercase hover:border-purple-500/30 transition-all font-bold"
                >
                  Reset Flow
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
