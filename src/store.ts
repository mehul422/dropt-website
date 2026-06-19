/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { OnboardingState, MatchedProfile } from './types';

interface OnboardingStore extends OnboardingState {
  updateField: <K extends keyof OnboardingState>(field: K, value: OnboardingState[K]) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  startMatchSimulation: () => Promise<void>;
  submitWaitlist: (phone: string) => Promise<boolean>;
  resetStore: () => void;
}

const initialProfiles: MatchedProfile[] = [
  {
    id: 'profile_1',
    name: 'Sarah',
    age: 20,
    college: 'Vanderbilt / West End',
    vibe: 'Outgoing Vandy fan',
    interests: ['Gameday Tailgates', 'Specialty Cafes', 'Late Night Drives'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=640&auto=format&fit=crop',
    matchReason: 'Vibe match over tailgating, country music, and exploring Nashville towns.',
    compatibilityScore: 98,
  },
  {
    id: 'profile_2',
    name: 'Caroline',
    age: 19,
    college: 'Vanderbilt / Commons',
    vibe: 'Creative & Cinematic',
    interests: ['Vinyl Records', 'Film Photography', 'Indie Rock'],
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=640&auto=format&fit=crop',
    matchReason: 'Aligned on music tastes, early morning library trips, and casual aesthetic style.',
    compatibilityScore: 93,
  },
  {
    id: 'profile_3',
    name: 'Hunter',
    age: 21,
    college: 'Vanderbilt / Highland Quad',
    vibe: 'Ambitious & Athletic',
    interests: ['College Football', 'Country Concerts', 'Greek Row'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=640&auto=format&fit=crop',
    matchReason: 'Perfect game partner with mutual affinity for stadium events and campus concerts.',
    compatibilityScore: 88,
  }
];

const initialState: OnboardingState = {
  name: '',
  college: 'Vanderbilt',
  age: 20,
  height: "6'2",
  background: 'White',
  interests: ['Gameday Tailgates', 'Specialty Cafes'],
  seeking: 'College match & game partner',
  vibe: 'Funny but not trying too hard',
  phone: '',
  agreedToTerms: true,
  currentStep: 0,
  isGeneratingMatch: false,
  matchScore: 0,
  matchedProfiles: [],
  hasJoinedWaitlist: false,
};

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  ...initialState,

  updateField: (field, value) => set((state) => ({ ...state, [field]: value })),

  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 4) })),

  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),

  goToStep: (step) => set(() => ({ currentStep: step })),

  startMatchSimulation: async () => {
    set({ isGeneratingMatch: true, matchScore: 0 });
    
    // Simulate telemetry processing
    const duration = 2500;
    const intervalTime = 50;
    const steps = duration / intervalTime;
    let currentStepCount = 0;

    const interval = setInterval(() => {
      currentStepCount++;
      const val = Math.min(Math.round((currentStepCount / steps) * 98), 98);
      set({ matchScore: val });
    }, intervalTime);

    await new Promise((resolve) => setTimeout(resolve, duration));
    clearInterval(interval);

    set({
      isGeneratingMatch: false,
      matchScore: 98,
      matchedProfiles: initialProfiles,
      currentStep: 3, // Go to direct results screen
    });
  },

  submitWaitlist: async (phone: string) => {
    set({ phone });
    // Defer backend to Python/FastAPI - simulate successful async reservation
    await new Promise((resolve) => setTimeout(resolve, 1200));
    set({ hasJoinedWaitlist: true, currentStep: 4 }); // Success Screen
    return true;
  },

  resetStore: () => set(initialState),
}));
