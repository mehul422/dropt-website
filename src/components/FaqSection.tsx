/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import Tapback from './Tapback';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How does the matchmaking work?",
    answer: "No awkward bios or endless swiping. Pick your SEC campus, select your interests (like college football, country concerts, or greek row), and lock in your vibe. Every Friday, verified students get matched with someone who shares their exact style."
  },
  {
    question: "Is my phone number kept private?",
    answer: "Absolutely. We strictly protect your privacy. Only your first name, age, college, and selected interests are shared with potential matches. Your phone number is strictly used to text you your weekly match notifications and nothing else."
  },
  {
    question: "Is Dropt free for college students?",
    answer: "Yes, completely free. We built Dropt exclusively for college students across the SEC. All you need is a verified .edu email address from a supported university to claim your spot and join the upcoming Friday drops."
  },
  {
    question: "Why do you use iMessage instead of an App Store download?",
    answer: "Nobody wants another cluttered dating app on their phone screen. By building Dropt straight into native texting, you get your match alerts directly in your comfortable messaging queue. No spam, no notifications clutter."
  },
  {
    question: "Which schools are currently supported?",
    answer: "We are currently live and matching at select campuses including the University of Florida, University of Georgia, University of Alabama, Auburn, LSU, Texas A&M, Ole Miss, and Vanderbilt."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-20 border-t border-zinc-900/60 bg-transparent relative">
      {/* Background soft glow elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-purple-950/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16 select-none">
          <h2 className="text-4xl md:text-6xl font-extralight tracking-tight text-white leading-tight">
            Frequently Asked<br />
            <span className="relative inline-block italic font-serif text-purple-200/90 font-light pr-1 pt-1">
              Questions
            </span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto font-light">
            Everything you need to know about Dropt on your campus.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-[#050505] border border-zinc-900/80 rounded-2xl overflow-hidden transition-colors hover:border-zinc-800"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer text-white"
                >
                  <span className="text-sm md:text-base font-medium text-zinc-200 hover:text-white transition-colors pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800/80 flex items-center justify-center text-zinc-400 transition-transform duration-300">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-zinc-900/30 text-xs md:text-sm text-zinc-400 leading-relaxed font-sans font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
