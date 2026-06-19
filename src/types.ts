/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface OnboardingState {
  name: string;
  college: string;
  age: number;
  height: string;
  background: string;
  interests: string[];
  seeking: string;
  vibe: string;
  phone: string;
  agreedToTerms: boolean;
  
  // Current UI navigation state
  currentStep: number;
  isGeneratingMatch: boolean;
  matchScore: number;
  matchedProfiles: MatchedProfile[];
  hasJoinedWaitlist: boolean;
}

export interface MatchedProfile {
  id: string;
  name: string;
  age: number;
  college: string;
  vibe: string;
  interests: string[];
  image: string;
  matchReason: string;
  compatibilityScore: number;
}

export interface Message {
  id: string;
  sender: 'user' | 'dropt' | 'system';
  text: string;
  timestamp: string;
  delay?: number;
}
