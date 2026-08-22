import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, Volume2, Shield, ArrowRight,
  CheckCircle, MessageCircle, Mic, BookOpen,
  Zap, Heart, ChevronRight, Play, Star,
  Award, AlertCircle, Sparkle, Home, User,
  Settings, BarChart2, LogOut, Grid, Users, Calendar, HelpCircle
} from 'lucide-react'
import curriculumData from './data/curriculum.json'

/* ═══════════════════════════════════════════════
   COLOR PALETTE TOKENS
═══════════════════════════════════════════════ */
const C = {
  cream:      '#FAF8F5',
  dark:       '#1E293B',
  terracotta: '#E07A5F',
  sage:       '#81B29A',
  mustard:    '#F2CC8F',
  sky:        '#A8DADC',
  clay:       '#E8E0D5',
  peach:      '#F4A97C',
}

/* ═══════════════════════════════════════════════
   DYNAMIC LANGUAGE DICTIONARY
═══════════════════════════════════════════════ */
const DICT = {
  English: {
    heroBadge: "Adaptive AI Tutor · Class K–12",
    headlinePart1: "The 1-on-1 AI Tutor That",
    headlineHighlight: "Adapts To Every Child.",
    subtitle: "A patient, bilingual AI companion for Class K-12. Meets your child exactly where they are—building real understanding through native voice, regional languages, and visual play.",
    btnK5: "Start K-5 Journey →",
    btnK10: "Start Class 6-12 Journey →",
    voiceBadge: "Voice Active (Hindi/Telugu/EN)",
    studentASpeech: "I think the answer is 2/4!",
    primaAResponse: "Nice try! But why did you pick 2 slices instead of 3?",
    studentBSpeech: "Because there are 4 slices in total and we picked 2 equal parts!",
    primaBResponse: "Bravo! 🎉 You truly understand equal parts!",
  },
  'हिंदी': {
    heroBadge: "अनुकूली एआई शिक्षक · कक्षा K–12",
    headlinePart1: "1-ऑन-1 AI ट्यूटर जो",
    headlineHighlight: "हर बच्चे के अनुसार ढलता है।",
    subtitle: "कक्षा K-12 के लिए एक धैर्यवान, द्विभाषी एआई साथी। आपके बच्चे को ठीक वहीं मिलता है जहाँ वे हैं—मातृभाषा, क्षेत्रीय भाषाओं और विजुअल प्ले द्वारा सच्ची समझ।",
    btnK5: "K-5 यात्रा शुरू करें →",
    btnK10: "कक्षा 6-12 यात्रा शुरू करें →",
    voiceBadge: "वॉयस एक्टिव (हिंदी/तेलगु/अंग्रेजी)",
    studentASpeech: "मुझे लगता है उत्तर 2/4 है!",
    primaAResponse: "अच्छा प्रयास! लेकिन आपने 3 के बजाय 2 टुकड़े क्यों चुने?",
    studentBSpeech: "क्योंकि कुल 4 स्लाइस हैं और हमने 2 बराबर भाग लिए!",
    primaBResponse: "शाबाश! 🎉 आप वास्तव में बराबर भागों को समझते हैं!",
  },
  'తెలుగు': {
    heroBadge: "అనుకూల AI ట్యూటర్ · క్లాస్ K–12",
    headlinePart1: "1-ఆన్-1 AI ట్యూటర్",
    headlineHighlight: "ప్రతి పిల్లవాడికి అనుగుణంగా మారుతుంది.",
    subtitle: "క్లాస్ K-12 కోసం ఒక ఓపికైన, ద్విభాషా AI సహచరుడు. మీ పిల్లలను సరిగ్గా వారు ఎక్కడ ఉన్నారో అక్కడ కలుస్తుంది—సొంత వాయిస్, ప్రాంతీయ భాషలు మరియు దృశ్య ఆట ద్వారా నిజమైన అవగాహన.",
    btnK5: "K-5 ప్రయాణం ప్రారంభించండి →",
    btnK10: "క్లాస్ 6-12 ప్రయాణం ప్రారంభించండి →",
    voiceBadge: "వాయిస్ యాక్టివ్ (తెలుగు/హిందీ/EN)",
    studentASpeech: "సమాధానం 2/4 అని నేను అనుకుంటున్నాను!",
    primaAResponse: "మంచి ప్రయత్నం! కానీ మీరు 3 కి బదులుగా 2 ముక్కలను ఎందుకు ఎంచుకున్నారు?",
    studentBSpeech: "ఎందుకంటే మొత్తం 4 స్లైస్‌లు ఉన్నాయి మరియు మేము 2 సమాన భాగాలను తీసుకున్నాము!",
    primaBResponse: "భేష్! 🎉 మీరు నిజంగా సమాన భాగాలను అర్థం చేసుకున్నారు!",
  }
}

/* ═══════════════════════════════════════════════
   REUSABLE TACTILE BUTTON
═══════════════════════════════════════════════ */
function TactileButton({ children, color = 'terracotta', size = 'md', className = '', onClick }) {
  const map = {
    terracotta: { bg: C.terracotta, text: 'white' },
    sage:       { bg: C.sage,       text: C.dark },
    mustard:    { bg: C.mustard,    text: C.dark },
    sky:        { bg: C.sky,        text: C.dark },
    dark:       { bg: C.dark,       text: 'white' },
    white:      { bg: 'white',      text: C.dark },
  }
  const { bg, text } = map[color] || map.terracotta
  const sizes = {
    sm: 'py-2.5 px-4 text-xs sm:text-sm',
    md: 'py-3.5 px-6 text-sm sm:text-base',
    lg: 'py-4 px-6 text-base sm:text-lg'
  }
  
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: -1, y: -1, boxShadow: '5px 5px 0px 0px rgba(30,41,59,1)' }}
      whileTap={{ x: 2, y: 2, boxShadow: '0px 0px 0px 0px rgba(30,41,59,1)' }}
      transition={{ duration: 0.06 }}
      style={{ backgroundColor: bg, color: text, boxShadow: '4px 4px 0px 0px rgba(30,41,59,1)' }}
      className={`rounded-2xl font-black font-display border-2 border-[#1E293B] cursor-pointer inline-flex items-center justify-center gap-2 select-none active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${sizes[size]} ${className}`}
    >
      {children}
    </motion.button>
  )
}

/* ═══════════════════════════════════════════════
   1. TOP NAVIGATION
═══════════════════════════════════════════════ */
function Navbar({ activeLang, setActiveLang, activeMode, setActiveMode, enterApp }) {
  const langs = ['English', 'हिंदी', 'తెలుగు']
  
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3"
      style={{
        backgroundColor: 'rgba(250, 248, 245, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '2px solid #1E293B'
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Logo & Mobile Lang Switcher */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 rounded-2xl bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]"
            >
              <span className="text-xl inline-block">⭐</span>
            </motion.div>
            <span className="font-black text-2xl font-display tracking-tight text-[#1E293B]">
              PRIMA
            </span>
          </div>

          {/* Mobile Language Switcher */}
          <div className="md:hidden flex items-center gap-1 bg-white p-1 rounded-full border-2 border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
            {langs.map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-2 py-1 rounded-full text-[10px] font-black font-display cursor-pointer transition-all duration-150 border-0 ${
                  activeLang === lang
                    ? 'bg-[#1E293B] text-white shadow-sm'
                    : 'text-[#1E293B] hover:bg-[#FAF8F5]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Mode Selector (Center) */}
        <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-full border-2 border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
          <button
            onClick={() => {
              setActiveMode('sprouts');
              if (enterApp) enterApp('sprouts', 'classroom');
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-black font-display cursor-pointer transition-all duration-150 border-0 flex items-center gap-1.5 ${
              activeMode === 'sprouts'
                ? 'bg-[#81B29A] text-white border-2 border-[#1E293B] shadow-sm'
                : 'text-[#1E293B] hover:bg-[#FAF8F5]'
            }`}
          >
            <span>🌱</span>
            <span className="text-[11px] sm:text-xs">Little Sprouts (K-5)</span>
          </button>
          <button
            onClick={() => {
              setActiveMode('bridge');
              if (enterApp) enterApp('bridge', 'classroom');
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-black font-display cursor-pointer transition-all duration-150 border-0 flex items-center gap-1.5 ${
              activeMode === 'bridge'
                ? 'bg-[#F2CC8F] text-[#1E293B] border-2 border-[#1E293B] shadow-sm'
                : 'text-[#1E293B] hover:bg-[#FAF8F5]'
            }`}
          >
            <span>🌉</span>
            <span className="text-[11px] sm:text-xs">Bridge Builders (6-12)</span>
          </button>
        </div>

        {/* Desktop Language Switcher & Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-1 bg-white p-1 rounded-full border-2 border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
            {langs.map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-3 py-1.5 rounded-full text-xs font-black font-display cursor-pointer transition-all duration-150 border-0 ${
                  activeLang === lang
                    ? 'bg-[#1E293B] text-white shadow-sm'
                    : 'text-[#1E293B] hover:bg-[#FAF8F5]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <TactileButton 
            color="sage" 
            size="sm" 
            onClick={() => {
              if (enterApp) enterApp('sprouts', 'session');
            }}
            className="text-[#1E293B]"
          >
            Launch Live Demo
          </TactileButton>
        </div>
      </div>
    </motion.nav>
  )
}

/* ═══════════════════════════════════════════════
   2. HERO SECTION (HIGH IMPACT AGENCY DESIGN)
═══════════════════════════════════════════════ */
function Hero({ lang, setActiveMode, enterApp }) {
  const t = DICT[lang] || DICT.English;

  return (
    <section className="relative pt-28 pb-20 px-4 sm:px-8 dot-bg overflow-hidden">
      {/* Ambient background soft glow circles */}
      <div className="absolute top-24 right-10 w-80 h-80 rounded-full opacity-25 blur-3xl pointer-events-none" style={{ backgroundColor: C.sky }} />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full opacity-25 blur-3xl pointer-events-none" style={{ backgroundColor: C.mustard }} />

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#1E293B] bg-[#F2CC8F] font-display text-xs sm:text-sm font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] mb-6">
              <Sparkles size={16} />
              {t.heroBadge}
            </div>

            {/* High Impact Headline (No SVG lines, Clean Badge Highlight) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-[#1E293B] leading-tight mb-6">
              {t.headlinePart1}{' '}
              <span className="inline-block px-3.5 py-1 mt-1 rounded-2xl bg-[#81B29A]/30 border-2 border-[#1E293B] text-[#2A9D8F] shadow-sm">
                {t.headlineHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#1E293B]/80 font-medium leading-relaxed mb-6 max-w-xl">
              {t.subtitle}
            </p>

            {/* Value Badges Pill Row */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              <div className="px-3.5 py-1.5 rounded-xl border-2 border-[#1E293B] bg-white text-xs font-black text-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                🎙️ Native Voice (Hindi, Telugu, English)
              </div>
              <div className="px-3.5 py-1.5 rounded-xl border-2 border-[#1E293B] bg-white text-xs font-black text-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                🧩 Zero-Test Diagnostics
              </div>
              <div className="px-3.5 py-1.5 rounded-xl border-2 border-[#1E293B] bg-white text-xs font-black text-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                🛡️ Safe & Encouragement-First
              </div>
            </div>

            {/* Paired CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Button 1: Sage Green #81B29A */}
              <TactileButton 
                color="sage" 
                size="lg" 
                className="w-full sm:w-auto text-[#1E293B]"
                onClick={() => {
                  if (enterApp) enterApp('sprouts', 'classroom', 'Class 5', 'Mathematics', 'Fractions');
                }}
              >
                {t.btnK5}
              </TactileButton>

              {/* Button 2: Pastel Yellow #F2CC8F */}
              <TactileButton 
                color="mustard" 
                size="lg" 
                className="w-full sm:w-auto text-[#1E293B]"
                onClick={() => {
                  if (enterApp) enterApp('bridge', 'classroom', 'Class 8', 'Mathematics', 'Fractions');
                }}
              >
                {t.btnK10}
              </TactileButton>
            </div>
          </motion.div>

          {/* Right Column Anti-Gravity Visual Cards */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[420px] flex items-center justify-center">
            
            {/* Background Halo */}
            <div className="absolute w-64 h-64 rounded-full border-2 border-dashed border-[#1E293B]/25 animate-spin-slow pointer-events-none" />

            {/* Card 1: Tactile Math */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 left-2 sm:left-4 z-20"
            >
              <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-4 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] w-52">
                <div className="text-sm font-black text-center text-[#1E293B]">
                  Tactile Math: 1/2 = 🍕/🍕
                </div>
                <div className="mt-2 text-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#A8DADC] border border-[#1E293B]">
                    Visual Fractions
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Native Voice Active */}
            <motion.div
              animate={{ y: [12, -12, 12], rotate: [3, -3, 3] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-8 left-4 sm:left-6 z-30"
            >
              <div className="bg-white border-2 border-[#1E293B] rounded-3xl px-4 py-3 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex items-center gap-3 w-64">
                <div className="w-9 h-9 rounded-xl bg-[#A8DADC] border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0">
                  <Volume2 size={18} color="#1E293B" />
                </div>
                <div>
                  <div className="text-xs font-black font-display text-[#1E293B]">
                    Native Voice Active (Hindi/Telugu)
                  </div>
                  <div className="flex items-end gap-1 mt-1.5 h-4">
                    {[4, 8, 6, 12, 7, 10, 5].map((h, i) => (
                      <div
                        key={i}
                        className="wave-bar w-1 rounded-full bg-[#81B29A]"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3: PRIMA Star AI Companion */}
            <motion.div
              animate={{ y: [-8, 8, -8], scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="absolute top-16 right-4 sm:right-6 z-20"
            >
              <div className="bg-[#F2CC8F] border-2 border-[#1E293B] rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] text-center w-44">
                <div className="text-5xl mb-1 filter drop-shadow-sm">
                  ⭐
                </div>
                <div className="text-sm font-black font-display text-[#1E293B] leading-tight">
                  PRIMA Star AI Companion
                </div>
                <div className="text-[11px] font-bold text-[#1E293B]/70 mt-1">
                  AI Companion
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   3. DYNAMIC DUAL-STORY CONTRAST SECTION
═══════════════════════════════════════════════ */
function DualStoryContrast() {
  return (
    <section className="py-20 px-4 sm:px-8 border-t-2 border-b-2 border-[#1E293B] bg-[#F5F2EB]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#1E293B] bg-[#E07A5F] text-white font-display text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] mb-4">
            <Zap size={14} /> The Contrast
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-[#1E293B] leading-tight mb-4">
            The classroom can't do this.<br />
            <span className="text-[#81B29A] underline decoration-2 underline-offset-4">PRIMA can.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#1E293B]/70 font-medium">
            Understanding why conventional learning leaves kids behind, and how 1-on-1 adaptive Socratic guidance changes everything.
          </p>
        </div>

        {/* Side-by-side Dual Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* LEFT CARD: Traditional Classroom */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#E8E0D5] border-2 border-[#1E293B] rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(30,41,59,1)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#E07A5F] text-white border-2 border-[#1E293B]">
                  Gaps & Test Anxiety
                </span>
                <span className="text-3xl">😟</span>
              </div>
              <h3 className="text-2xl font-black font-display text-[#1E293B] mb-6">
                The Traditional Classroom <span className="text-sm font-normal text-[#1E293B]/60">(Stressed & Overwhelmed)</span>
              </h3>

              {/* Story Visuals */}
              <div className="space-y-4">
                <div className="bg-white/80 border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/20 border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    🏫
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">1 Teacher vs 50 Students</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">One-size-fits-all pace. No room for individual questions or real-time diagnostic catching.</p>
                  </div>
                </div>

                <div className="bg-white/80 border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/20 border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    😔
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Hidden Gaps & Quiet Fear</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Child falls behind silently, fearing humiliation or bad marks if they ask for help.</p>
                  </div>
                </div>

                <div className="bg-white/80 border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/20 border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    😰
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Severe Test Anxiety</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">High-stakes examinations grade the student based on memorized shortcuts rather than deep understanding.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t-2 border-[#1E293B]/20 text-xs font-bold text-[#E07A5F] flex items-center gap-2">
              <AlertCircle size={16} /> Result: Memorization without understanding
            </div>
          </motion.div>

          {/* RIGHT CARD: PRIMA 1-on-1 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#81B29A] border-2 border-[#1E293B] rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(30,41,59,1)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#F2CC8F] text-[#1E293B] border-2 border-[#1E293B]">
                  Zero Judgment, Real Mastery
                </span>
                <span className="text-3xl">🌟</span>
              </div>
              <h3 className="text-2xl font-black font-display text-[#1E293B] mb-6">
                The PRIMA 1-on-1 Experience <span className="text-sm font-normal text-[#1E293B]/80">(Happy & Encouraged)</span>
              </h3>

              {/* Story Visuals */}
              <div className="space-y-4">
                <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    ⭐
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Patient AI Companion</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Never gets tired, never judges wrong answers, and celebrates every small milestone.</p>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#A8DADC] border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    🎙️
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Native Audio in Hindi/Telugu/EN</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Children explain concepts in their mother tongue naturally, unlocking deep comprehension.</p>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    🎓
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Zero Judgment & Real Mastery</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">No scary exams. Interactive diagnostic slicers and Socratic loops verify real understanding before advancing.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t-2 border-[#1E293B]/30 text-xs font-black text-[#1E293B] flex items-center gap-2">
              <CheckCircle size={16} /> Result: Lifelong confidence & problem solving
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   4. INTERACTIVE DEMO PREVIEW WIDGET
═══════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════
   LOCAL DICTIONARIES FOR LIVE SIMULATOR
═══════════════════════════════════════════════ */
const LOCAL_DICT = {
  English: {
    pickAvatar: "Pick your avatar to login!",
    welcomeSprout: "Welcome, Sprout!",
    voicePrompt: "Let's share this pizza equally among 4 friends!",
    unequalGuide: "Tommy's slice is too big! Let's make them equal!",
    equalSuccess: "Perfect! Everyone gets exactly 1/4 of the pizza!",
    slicingStyle: "Slicing Configuration",
    sliceEqually: "Equal Slices",
    sliceUnequally: "Unequal Slices",
    logout: "Logout",
    avatarNames: {
      star: "Star ⭐",
      rocket: "Rocket 🚀",
      bear: "Bear 🐻",
      pizza: "Pizza 🍕"
    }
  },
  'हिंदी': {
    pickAvatar: "लॉगिन करने के लिए अपना अवतार चुनें!",
    welcomeSprout: "स्वागत है, छोटे दोस्त!",
    voicePrompt: "चलो इस पिज़्ज़ा को 4 दोस्तों में बराबर बाँटते हैं!",
    unequalGuide: "टॉमी का टुकड़ा बहुत बड़ा है! चलो उन्हें बराबर बनाते हैं!",
    equalSuccess: "उत्कृष्ट! हर किसी को पिज़्ज़ा का ठीक 1/4 हिस्सा मिलता है!",
    slicingStyle: "काटने की शैली",
    sliceEqually: "समान टुकड़े",
    sliceUnequally: "असमान टुकड़े",
    logout: "लॉगआउट",
    avatarNames: {
      star: "तारा ⭐",
      rocket: "रॉकेट 🚀",
      bear: "भालू 🐻",
      pizza: "पिज़्ज़ा 🍕"
    }
  },
  'తెలుగు': {
    pickAvatar: "లాగిన్ చేయడానికి మీ అవతార్‌ను ఎంచుకోండి!",
    welcomeSprout: "స్వాగతం, చిట్టి స్నేహితుడా!",
    voicePrompt: "ఈ పిజ్జాను 4 స్నేహితులకు సమానంగా పంచుదాం!",
    unequalGuide: "టామీ ముక్క చాలా పెద్దగా ఉంది! వాటిని సమానంగా చేద్దాం!",
    equalSuccess: "అద్భుతం! అందరికీ ఖచ్చితంగా 1/4 వంతు పిజ్జా లభిస్తుంది!",
    slicingStyle: "కత్తిరింపు విధానం",
    sliceEqually: "సమాన ముక్కలు",
    sliceUnequally: "అసమాన ముక్కలు",
    logout: "లాగ్ అవుట్",
    avatarNames: {
      star: "నక్షత్రం ⭐",
      rocket: "రాకెట్ 🚀",
      bear: "ఎలుగుబంటి 🐻",
      pizza: "పిజ్జా 🍕"
    }
  }
}

function LiveDemoWidget({ lang, activeMode, setActiveMode }) {
  // Voice & Interaction states
  const [activeScenario, setActiveScenario] = useState('1') // '1' | '2' | '3'
  const [speakerState, setSpeakerState] = useState('idle') // 'idle' | 'student_speaking' | 'prima_speaking' | 'listening' | 'thinking'
  const [cakeSlices, setCakeSlices] = useState(4) // 2 | 4 | 8
  const [eatenSlices, setEatenSlices] = useState([false, false, false, false])
  
  // Custom interactive input state (Text fallback & Live voice transcript)
  const [customInputText, setCustomInputText] = useState('')
  const [conversationHistory, setConversationHistory] = useState([])
  const [safetyTriggered, setSafetyTriggered] = useState(false)

  // Demo walkthrough states
  const [demoMode, setDemoMode] = useState('interactive') // 'interactive' | 'student_a' | 'student_b'
  const [demoStep, setDemoStep] = useState(0)

  // Student profile state (Telemetry & Debug Panel)
  const [studentState, setStudentState] = useState({
    name: 'Aarav',
    class: '5',
    concept: 'Fraction Comparison',
    mastery: 54,
    misconception: 'None',
    status: 'PROVISIONAL',
    intervention: 'None',
    verification: 'Pending',
    nextDifficulty: 'Level 2',
    engagement: 'Good',
    mood: 'Confident & Happy',
    moodBadge: '🟢',
    confidence: 85
  })

  const t = DICT[lang] || DICT.English

  // Text-To-Speech helper
  const speakPRIMA = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      if (lang === 'हिंदी') utterance.lang = 'hi-IN'
      else if (lang === 'తెలుగు') utterance.lang = 'te-IN'
      else utterance.lang = 'en-US'
      window.speechSynthesis.speak(utterance)
    }
  }

  // Web Speech Recognition
  const startSpeechRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert("Web Speech recognition is not supported in this browser. Please type your response instead!")
      return
    }
    const rec = new SpeechRecognition()
    rec.lang = lang === 'हिंदी' ? 'hi-IN' : lang === 'తెలుగు' ? 'te-IN' : 'en-US'
    rec.interimResults = false
    rec.maxAlternatives = 1

    setSpeakerState('listening')

    rec.onresult = (event) => {
      const speechToText = event.results[0][0].transcript
      setCustomInputText(speechToText)
      setSpeakerState('thinking')
      setTimeout(() => {
        processCustomInput(speechToText)
      }, 1200)
    }

    rec.onerror = () => {
      setSpeakerState('idle')
    }

    rec.onend = () => {
      if (speakerState === 'listening') setSpeakerState('idle')
    }

    rec.start()
  }

  // Predefined Safety distress check
  const checkSafetyTrigger = (text) => {
    const lower = text.toLowerCase()
    const triggers = ['hurt', 'scared', 'cry', 'alone', 'afraid', 'help me', 'danger', 'abuse', 'दर्द', 'डर', 'భయం', 'బాధ']
    return triggers.some(t => lower.includes(t))
  }

  const triggerPredefinedSafety = () => {
    setSafetyTriggered(true)
    const safetyMsg = lang === 'हिंदी'
      ? "मुझे यह सुनकर दुख हुआ। कृपया किसी भरोसेमंद वयस्क, जैसे अपने माता-पिता या शिक्षक से बात करें। मैं यहाँ आपका इंतजार करूँगा।"
      : lang === 'తెలుగు'
        ? "నేను వింటున్నాను. దయచేసి మీ తల్లిదండ్రులు లేదా ఉపాధ్యాయులతో దీని గురించి మాట్లాడండి. నేను ఇక్కడే ఉంటాను."
        : "Hey, I'm here. It's really important to talk to a parent, teacher, or a trusted adult when things feel scary or overwhelming. Would you like me to wait while you talk to them?"

    setConversationHistory(prev => [
      ...prev,
      { sender: 'student', text: '...' },
      { sender: 'prima', text: safetyMsg }
    ])
    setStudentState(prev => ({
      ...prev,
      engagement: 'Distressed / Safety Mode',
      mood: 'Distressed',
      moodBadge: '🔴',
      confidence: 10
    }))
    setSpeakerState('prima_speaking')
    speakPRIMA(safetyMsg)
    setTimeout(() => setSpeakerState('idle'), 4000)
  }

  // Handle custom typed or spoken student responses
  const processCustomInput = (text) => {
    if (!text.trim()) return

    setSpeakerState('thinking')

    if (checkSafetyTrigger(text)) {
      triggerPredefinedSafety()
      setCustomInputText('')
      return
    }

    const lower = text.toLowerCase()
    let responseText = ""
    let nextState = { ...studentState }

    // Keyword logic for adaptive math tutoring
    if (lower.includes('3/8') || lower.includes('three eighths') || lower.includes('denominator') && (lower.includes('add') || lower.includes('plus'))) {
      // Denominator Addition Misconception
      responseText = lang === 'हिंदी'
        ? "ओह! आपने हर और अंश दोनों को जोड़ दिया (4+4=8)! पर हर तो सिर्फ टुकड़े का आकार है। क्या आप नीचे केक पर देख सकते हैं?"
        : lang === 'తెలుగు'
          ? "ఓహో! మీరు హారాలను కూడా కలిపారు (4+4=8)! కానీ హారం అంటే కేవలం ముక్క పరిమాణం. కింద కేక్‌పై చూడగలరా?"
          : "You added both the numerators and the denominators (4 + 4 = 8)! But denominators represent the size of the slice, not the quantity. Let's look at the cake visual below to compare!"
      
      nextState.misconception = 'M001: Denominator Addition Error'
      nextState.intervention = 'Visual Slicing Counter-example'
      nextState.status = 'PROVISIONAL'
      nextState.mood = 'Hesitant / Unsure'
      nextState.moodBadge = '🟡'
      nextState.confidence = 35
      nextState.mastery = 42
      setActiveScenario('2') // Sync visual slicer
    } else if (lower.includes('3/4') || lower.includes('three fourths') || lower.includes('three quarters')) {
      // Correct math response
      responseText = lang === 'हिंदी'
        ? "बहुत बढ़िया! लेकिन क्या आप मुझे अपने शब्दों में बता सकते हैं कि हर 4 ही क्यों रहा और 8 नहीं हुआ?"
        : lang === 'తెలుగు'
          ? "భేష్! కానీ హారం 8 అవ్వకుండా 4 గానే ఎందుకు ఉందో మీ సొంత మాటల్లో చెప్పగలరా?"
          : "Awesome! But tell me in your own words WHY the denominator stayed 4 instead of becoming 8?"

      nextState.misconception = 'None'
      nextState.status = 'VERIFICATION'
      nextState.mood = 'Confident & Happy'
      nextState.moodBadge = '🟢'
      nextState.confidence = 88
      nextState.mastery = 75
    } else {
      // General encouraging socratic response
      responseText = lang === 'हिंदी'
        ? "दिलचस्प विचार! चलिए इसे मिलकर केक काटकर देखते हैं कि आकार कैसे बदलता है।"
        : lang === 'తెలుగు'
          ? "ఆసక్తికరమైన ఆలోచన! ఒకసారి కింద కేక్ కట్ చేసి పరిమాణం ఎలా మారుతుందో చూద్దాం."
          : "That's an interesting perspective! Let's reason about it together. Imagine cutting a cake into equal pieces below!"

      nextState.mood = 'Hesitant / Unsure'
      nextState.moodBadge = '🟡'
      nextState.confidence = 50
    }

    setConversationHistory(prev => [
      ...prev,
      { sender: 'student', text: text },
      { sender: 'prima', text: responseText }
    ])

    setStudentState(nextState)
    setCustomInputText('')
    setSpeakerState('prima_speaking')
    speakPRIMA(responseText)
    setTimeout(() => {
      setSpeakerState('idle')
    }, 4500)
  }

  // Trigger scenario animations
  const triggerScenario = (num) => {
    setActiveScenario(num)
    setSafetyTriggered(false)
    let sText = ""
    let pText = ""
    let nextState = { ...studentState }

    if (num === '1') {
      sText = lang === 'हिंदी' ? "मुझे 3/4 मिला क्योंकि कुल 4 में से 3 टुकड़े खाए गए थे!" : lang === 'తెలుగు' ? "మొత్తం 4 ముక్కలలో 3 ముక్కలు తినబడ్డాయి కాబట్టి నాకు 3/4 వచ్చింది!" : "I got 3/4 because 3 slices were eaten out of 4 total!"
      pText = lang === 'हिंदी' ? "बिल्कुल सही! 🌟 आपने इसे बहुत अच्छे से समझाया। चलिए अब मिश्रित भिन्नों पर चलते हैं!" : lang === 'తెలుగు' ? "ఖచ్చితంగా సరిపోయింది! 🌟 మీరు చాలా అందంగా వివరించారు. ఇప్పుడు మిశ్రమ భిన్నాలకు వెళ్దాం!" : "Spot on! 🌟 You explain that beautifully. Let's level up to mixed fractions now!"
      
      nextState.mood = 'Confident & Happy'
      nextState.moodBadge = '🟢'
      nextState.confidence = 95
      nextState.mastery = 92
      nextState.status = 'VERIFIED_MASTERED'
      nextState.nextDifficulty = 'Class 8 Algebraic Fractions'
      nextState.misconception = 'None'
    } else if (num === '2') {
      sText = lang === 'हिंदी' ? "अम... शायद 3/8? मुझे लगता है?" : lang === 'తెలుగు' ? "ఉమ్... బహుశా 3/8? నేను అనుకుంటున్నాను?" : "Um... maybe 3/8? I think?"
      pText = lang === 'हिंदी' ? "बिल्कुल भी तनाव न लें! चलिए सोचते हैं: क्या टुकड़ों का आकार बदल गया जब हमने उन्हें एक साथ रखा?" : lang === 'తెలుగు' ? "అస్సలు కంగారు పడకండి! ఆలోచిద్దాం: ముక్కలను కలిపినప్పుడు వాటి పరిమాణం మారిందా?" : "No stress at all! Let's think: did the size of the slices change when we put them together?"
      
      nextState.mood = 'Hesitant / Unsure'
      nextState.moodBadge = '🟡'
      nextState.confidence = 40
      nextState.mastery = 48
      nextState.status = 'PROVISIONAL'
      nextState.misconception = 'M001: Denominator Addition Error'
    } else {
      sText = lang === 'हिंदी' ? "मुझे यह गणित समझ नहीं आ रहा... यह बहुत कठिन है।" : lang === 'తెలుగు' ? "నాకు ఈ లెక్కలు అర్థం కావడం లేదు... ఇది చాలా కష్టంగా ఉంది." : "I don't get this math... it's too hard."
      pText = lang === 'हिंदी' ? "अरे, एक सांस लो! गणित तो बस एक पहेली है। चलिए संख्याओं को भूल जाते हैं और इस केक को एक साथ काटते हैं!" : lang === 'తెలుగు' ? "హే, ఒకసారి ఊపిరి పీల్చుకోండి! లెక్కలు కేవలం ఒక పజిల్ మాత్రమే. ఒక క్షణం నంబర్లను మర్చిపోయి, ఈ కేక్‌ను కలిసి కట్ చేద్దాం!" : "Hey, take a breath! Math is just a puzzle. Let's forget the numbers for a second and slice this cake together!"
      
      nextState.mood = 'Frustrated / Confused'
      nextState.moodBadge = '🔴'
      nextState.confidence = 15
      nextState.mastery = 30
      nextState.status = 'UNKNOWN'
      nextState.misconception = 'Severe Conceptual Block'
    }

    setSpeakerState('student_speaking')
    setConversationHistory([
      { sender: 'student', text: sText }
    ])

    setTimeout(() => {
      setSpeakerState('prima_speaking')
      setConversationHistory(prev => [
        ...prev,
        { sender: 'prima', text: pText }
      ])
      speakPRIMA(pText)
      setStudentState(nextState)
    }, 2200)

    setTimeout(() => {
      setSpeakerState('idle')
    }, 5500)
  }

  // Dual Student Deterministic Walkthrough
  const runDemoStep = (mode, step) => {
    setDemoMode(mode)
    setDemoStep(step)
    setSafetyTriggered(false)
    let sText = ""
    let pText = ""
    let nextState = { ...studentState }

    if (mode === 'student_a') {
      // Student A: Conceptual Struggler Walkthrough
      if (step === 1) {
        pText = "Hi Aarav! Let's learn fractions. What is 2/4 + 1/4?"
        setConversationHistory([{ sender: 'prima', text: pText }])
        nextState.status = 'UNKNOWN'
        nextState.mastery = 35
        nextState.confidence = 60
        nextState.mood = 'Neutral'
        nextState.moodBadge = '⚪'
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      } else if (step === 2) {
        sText = "2/4 + 1/4 is 3/8 because 2+1=3 and 4+4=8!"
        pText = "Aha, you added denominators! But denominators are the sizes of slices. Let's look at the cake helper below."
        setConversationHistory([
          { sender: 'prima', text: "What is 2/4 + 1/4?" },
          { sender: 'student', text: sText },
          { sender: 'prima', text: pText }
        ])
        nextState.misconception = 'M001: Denominator Addition Error'
        nextState.intervention = 'Cake Slicing Visual proof'
        nextState.mood = 'Hesitant / Unsure'
        nextState.moodBadge = '🟡'
        nextState.confidence = 35
        nextState.mastery = 40
        setCakeSlices(4)
        setActiveScenario('3') // show visual cake
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      } else if (step === 3) {
        sText = "Oh, I see! Slices divided into 8 parts are way smaller than 4 parts!"
        pText = "Spot on! So, when we add slices of the same size, the size stays 4. What is the sum?"
        setConversationHistory([
          { sender: 'student', text: "2/4 + 1/4 is 3/8 because 2+1=3 and 4+4=8!" },
          { sender: 'prima', text: "But denominators are the sizes of slices..." },
          { sender: 'student', text: sText },
          { sender: 'prima', text: pText }
        ])
        nextState.misconception = 'None'
        nextState.status = 'VERIFICATION'
        nextState.mood = 'Confident & Happy'
        nextState.moodBadge = '🟢'
        nextState.confidence = 70
        nextState.mastery = 65
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      } else if (step === 4) {
        sText = "It is 3/4! Because we only count the slices: 2 + 1 = 3."
        pText = "Perfect! Mastery verified Aarav! You did fantastic."
        setConversationHistory([
          { sender: 'student', text: "Slices divided into 8 parts are way smaller!" },
          { sender: 'prima', text: "So, what is the sum?" },
          { sender: 'student', text: sText },
          { sender: 'prima', text: pText }
        ])
        nextState.status = 'VERIFIED_MASTERED'
        nextState.mastery = 85
        nextState.confidence = 90
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      }
    } else {
      // Student B: Confident Learner Walkthrough
      if (step === 1) {
        pText = "Hi! Let's learn fractions. What is 2/4 + 1/4?"
        setConversationHistory([{ sender: 'prima', text: pText }])
        nextState.status = 'UNKNOWN'
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      } else if (step === 2) {
        sText = "It is 3/4. Slices are the same size, so we only add numerators."
        pText = "Correct! Let's verify: would 1/2 be bigger than 1/10? Why?"
        setConversationHistory([
          { sender: 'prima', text: "What is 2/4 + 1/4?" },
          { sender: 'student', text: sText },
          { sender: 'prima', text: pText }
        ])
        nextState.status = 'VERIFICATION'
        nextState.mood = 'Confident & Happy'
        nextState.moodBadge = '🟢'
        nextState.confidence = 95
        nextState.mastery = 80
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      } else if (step === 3) {
        sText = "Yes, 1/2 is much bigger because dividing a whole into 2 parts gives much larger slices than dividing into 10 parts!"
        pText = "Exceptional reasoning! Mastery verified. Let's accelerate to mixed algebraic fractions!"
        setConversationHistory([
          { sender: 'student', text: "It is 3/4. Slices are the same size..." },
          { sender: 'prima', text: "Would 1/2 be bigger than 1/10?" },
          { sender: 'student', text: sText },
          { sender: 'prima', text: pText }
        ])
        nextState.status = 'VERIFIED_MASTERED'
        nextState.mastery = 95
        nextState.nextDifficulty = 'Class 8 Algebraic Fractions'
        setSpeakerState('prima_speaking')
        speakPRIMA(pText)
      }
    }

    setStudentState(nextState)
  }

  // Draw Audio Wave bars
  const renderWaveform = () => {
    const barHeights = [4, 12, 18, 28, 32, 24, 18, 10, 4, 12, 20, 26, 30, 18, 12, 6]
    
    if (speakerState === 'student_speaking' || speakerState === 'listening') {
      return (
        <div className="flex items-center justify-center gap-1.5 h-16 w-full">
          {barHeights.map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [4, h * 1.5, 4] }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.03 }}
              className="w-2 rounded-full bg-[#E07A5F]"
              style={{ height: '6px' }}
            />
          ))}
        </div>
      )
    }

    if (speakerState === 'prima_speaking' || speakerState === 'thinking') {
      return (
        <div className="flex items-center justify-center gap-1.5 h-16 w-full">
          {barHeights.map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [4, h * 1.5, 4] }}
              transition={{ duration: 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.02 }}
              className="w-2 rounded-full bg-[#81B29A]"
              style={{ height: '6px' }}
            />
          ))}
        </div>
      )
    }

    return (
      <div className="flex items-center justify-center gap-1.5 h-16 w-full opacity-10">
        {barHeights.map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-[#1E293B]" />
        ))}
      </div>
    )
  }

  return (
    <section id="demo-section" className="py-20 px-4 sm:px-8 border-t-2 border-[#1E293B] bg-[#FAF8F5] dot-bg">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#1E293B] bg-[#F2CC8F] font-display text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] mb-4">
            <Sparkles size={14} /> HACKATHON LIVE PREVIEW
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-[#1E293B]">
            PRIMA Conversational AI Mentor Canvas
          </h2>
          <p className="text-sm sm:text-base text-[#1E293B]/70 font-medium mt-2 max-w-2xl mx-auto">
            Interact with PRIMA live using your voice, preview built-in safety responses, or select a deterministic walkthrough to demonstrate active Socratic reasoning.
          </p>
        </div>

        {/* Demo Mode Toggle Tabs */}
        <div className="flex justify-center gap-2 mb-10 bg-white p-1 rounded-2xl border-2 border-[#1E293B] max-w-xl mx-auto shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
          <button
            onClick={() => {
              setDemoMode('interactive')
              setConversationHistory([])
              setStudentState(prev => ({ ...prev, status: 'PROVISIONAL', mastery: 54, misconception: 'None' }))
            }}
            className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              demoMode === 'interactive'
                ? 'bg-[#1E293B] text-white'
                : 'text-[#1E293B] hover:bg-[#FAF8F5]'
            }`}
          >
            Live Conversation
          </button>
          <button
            onClick={() => {
              runDemoStep('student_a', 1)
            }}
            className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              demoMode === 'student_a'
                ? 'bg-[#E07A5F] text-white border border-[#1E293B]'
                : 'text-[#E07A5F] hover:bg-[#FAF8F5]'
            }`}
          >
            Student A: Struggler
          </button>
          <button
            onClick={() => {
              runDemoStep('student_b', 1)
            }}
            className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              demoMode === 'student_b'
                ? 'bg-[#81B29A] text-white border border-[#1E293B]'
                : 'text-[#81B29A] hover:bg-[#FAF8F5]'
            }`}
          >
            Student B: Confident
          </button>
        </div>

        {/* Walkthrough controller buttons for deterministic modes */}
        {demoMode !== 'interactive' && (
          <div className="bg-[#F2CC8F]/30 border-2 border-[#1E293B] rounded-3xl p-5 mb-8 text-center max-w-2xl mx-auto shadow-sm">
            <span className="text-xs font-black uppercase text-[#1E293B]/60 tracking-wider block mb-2">
              Walkthrough Steps (Click Next to Demo to Judges)
            </span>
            <div className="flex flex-wrap justify-center gap-3">
              {demoMode === 'student_a' ? (
                <>
                  {[1, 2, 3, 4].map(step => (
                    <button
                      key={step}
                      onClick={() => runDemoStep('student_a', step)}
                      className={`px-4 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                        demoStep === step
                          ? 'bg-[#E07A5F] text-white border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]'
                          : 'bg-white text-[#1E293B] border-[#1E293B]/20 hover:bg-[#FAF8F5]'
                      }`}
                    >
                      Step {step}: {step === 1 ? 'Start Question' : step === 2 ? 'Denominator Error' : step === 3 ? 'Intervention' : 'Mastered'}
                    </button>
                  ))}
                </>
              ) : (
                <>
                  {[1, 2, 3].map(step => (
                    <button
                      key={step}
                      onClick={() => runDemoStep('student_b', step)}
                      className={`px-4 py-2 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                        demoStep === step
                          ? 'bg-[#81B29A] text-white border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]'
                          : 'bg-white text-[#1E293B] border-[#1E293B]/20 hover:bg-[#FAF8F5]'
                      }`}
                    >
                      Step {step}: {step === 1 ? 'Start Question' : step === 2 ? 'Correct Answer' : 'Verification Success'}
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>
        )}

        {/* Core Canvas Simulator */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT COLUMN: Mascot & Wave Visualizer */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
            
            {/* Mascot panel */}
            <div className="text-center py-4">
              <motion.div
                animate={{ y: [-6, 6, -6], rotate: [-2, 2, -2] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-24 h-24 rounded-full border-2 border-[#1E293B] bg-[#F2CC8F] flex items-center justify-center text-5xl mx-auto shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] bounce-star"
              >
                {activeMode === 'sprouts' ? '⭐' : '🎓'}
              </motion.div>
              
              <h3 className="font-black text-lg text-[#1E293B] mt-4 font-display">
                {activeMode === 'sprouts' ? 'PRIMA Star' : 'PRIMA Lead'}
              </h3>
              <p className="text-[10px] text-[#1E293B]/50 font-black uppercase tracking-wider mt-1">
                {activeMode === 'sprouts' ? 'K–5 AI Companion' : 'Class 6–12 AI Mentor'}
              </p>
            </div>

            {/* Live Audio Wave monitor */}
            <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4 my-6 text-center shadow-inner">
              <span className="text-[9px] font-black uppercase text-[#1E293B]/40 block mb-2 tracking-wider">
                Vocal Waveform Monitor
              </span>
              {renderWaveform()}
              <div className="text-xs font-black text-[#1E293B] mt-3">
                {speakerState === 'student_speaking' ? (
                  <span className="text-[#E07A5F]">👦 Student Speaking...</span>
                ) : speakerState === 'prima_speaking' ? (
                  <span className="text-[#81B29A]">🔊 PRIMA Speaking...</span>
                ) : speakerState === 'listening' ? (
                  <span className="text-[#E07A5F] animate-pulse">🎙️ Listening... Speak now!</span>
                ) : speakerState === 'thinking' ? (
                  <span className="text-[#F2CC8F] animate-bounce">🤔 Analyzing reasoning...</span>
                ) : (
                  <span className="text-[#1E293B]/30">💤 Waveform Idle</span>
                )}
              </div>
            </div>

            {/* Main Friendly mic trigger */}
            <div className="text-center pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startSpeechRecognition}
                className={`w-16 h-16 rounded-full border-2 border-[#1E293B] flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] transition-all cursor-pointer ${
                  speakerState === 'listening' 
                    ? 'bg-[#E07A5F] text-white animate-pulse'
                    : speakerState === 'prima_speaking'
                      ? 'bg-[#81B29A] text-white animate-bounce'
                      : 'bg-[#F2CC8F] text-[#1E293B]'
                }`}
              >
                <Mic size={24} />
              </motion.button>
              <span className="text-xs font-black text-[#1E293B] block mt-3">
                {speakerState === 'listening' ? 'Listening to voice...' : 'Click Mic to Speak'}
              </span>
            </div>

          </div>

          {/* MIDDLE COLUMN: Telemetry & Dialogue bubble Log */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Telemetry Dashboard */}
            <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
              <span className="text-xs font-black uppercase text-[#1E293B]/50 tracking-wider block mb-4">
                📊 Real-Time Emotional & Tone Telemetry
              </span>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Detected Emotional State */}
                <div>
                  <span className="text-[10px] font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1.5">
                    Detected Mood State
                  </span>
                  <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border-2 border-[#1E293B] rounded-xl px-4 py-2 font-black text-sm text-[#1E293B] w-full">
                    <span>{studentState.moodBadge}</span>
                    <span>{studentState.mood}</span>
                  </div>
                  <span className="text-[9px] font-bold text-[#1E293B]/50 block mt-1">
                    Action: {studentState.mood === 'Frustrated / Confused' ? 'Simplify & trigger visual aids' : 'Encourage & maintain momentum'}
                  </span>
                </div>

                {/* Vocal Confidence Meter */}
                <div>
                  <span className="text-[10px] font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1.5">
                    Vocal Confidence
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="flex-grow bg-[#FAF8F5] border-2 border-[#1E293B] rounded-full h-4 overflow-hidden p-0.5">
                      <motion.div
                        animate={{ width: `${studentState.confidence}%` }}
                        transition={{ duration: 0.5 }}
                        className={`h-full rounded-full ${
                          studentState.confidence > 75 
                            ? 'bg-[#81B29A]' 
                            : studentState.confidence > 35 
                              ? 'bg-[#F2CC8F]' 
                              : 'bg-[#E07A5F]'
                        }`}
                      />
                    </div>
                    <span className="text-xs font-black text-[#1E293B]">{studentState.confidence}%</span>
                  </div>
                  <span className="text-[9px] font-bold text-[#1E293B]/50 block mt-1">
                    Evaluates pauses, speed & hesitation
                  </span>
                </div>
              </div>
            </div>

            {/* Conversation Log window */}
            <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex-grow flex flex-col justify-between min-h-[300px]">
              
              <div className="space-y-4 mb-6">
                <span className="text-xs font-black uppercase text-[#1E293B]/50 tracking-wider block mb-3">
                  💬 Socratic Dialogue Log
                </span>

                {/* Default welcome prompt if history is empty */}
                {conversationHistory.length === 0 && (
                  <div className="flex items-start gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-xl bg-[#1E293B] text-white border-2 border-[#1E293B] flex items-center justify-center font-bold text-xs flex-shrink-0">
                      ⭐
                    </div>
                    <div className="bg-[#81B29A]/15 border-2 border-[#81B29A] rounded-2xl rounded-tr-none px-4 py-2.5 max-w-md shadow-sm">
                      <div className="text-[9px] font-black text-[#81B29A] uppercase mb-0.5">PRIMA Mentor</div>
                      <div className="font-bold text-sm text-[#1E293B]">
                        "Hi Aarav! I'm PRIMA. 😊 What is 2/4 + 1/4? Tell me what you think!"
                      </div>
                    </div>
                  </div>
                )}

                {conversationHistory.map((chat, idx) => (
                  <div key={idx} className={`flex items-start gap-3 ${chat.sender === 'prima' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl border-2 border-[#1E293B] flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                      chat.sender === 'prima' ? 'bg-[#1E293B] text-white' : 'bg-[#F2CC8F] text-[#1E293B]'
                    }`}>
                      {chat.sender === 'prima' ? '⭐' : '👦'}
                    </div>
                    <div className={`border-2 border-[#1E293B] rounded-2xl px-4 py-2.5 max-w-md shadow-sm ${
                      chat.sender === 'prima' 
                        ? 'bg-[#81B29A]/15 border-[#81B29A] rounded-tr-none' 
                        : 'bg-[#FAF8F5] rounded-tl-none'
                    }`}>
                      <span className={`text-[9px] font-black uppercase block mb-0.5 ${
                        chat.sender === 'prima' ? 'text-[#81B29A]' : 'text-[#1E293B]/40'
                      }`}>
                        {chat.sender === 'prima' ? 'PRIMA Mentor' : 'Student'}
                      </span>
                      <p className="font-bold text-sm text-[#1E293B]">
                        {chat.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Predefined scenario / inputs fallback container */}
              {demoMode === 'interactive' && (
                <div className="border-t-2 border-[#1E293B]/10 pt-4 space-y-4">
                  {/* Demo Interactive Prompt Helper buttons */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    <button
                      onClick={() => processCustomInput("I think it is 3/8 because 4 + 4 is 8!")}
                      className="bg-white border-2 border-[#1E293B] px-3 py-1.5 rounded-xl text-[10px] font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                    >
                      ✏️ Simulate: "I think 3/8..." (Misconception A)
                    </button>
                    <button
                      onClick={() => processCustomInput("The answer is 3/4")}
                      className="bg-white border-2 border-[#1E293B] px-3 py-1.5 rounded-xl text-[10px] font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                    >
                      ✏️ Simulate: "The answer is 3/4" (Correct)
                    </button>
                    <button
                      onClick={triggerPredefinedSafety}
                      className="bg-[#E07A5F]/15 border-2 border-[#E07A5F] text-[#E07A5F] px-3 py-1.5 rounded-xl text-[10px] font-black shadow-[2px_2px_0px_0px_rgba(224,122,95,1)] hover:-translate-y-[1px] cursor-pointer"
                    >
                      ⚠️ Simulate Child Distress (Safety response check)
                    </button>
                  </div>

                  {/* Fallback Text Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customInputText}
                      onChange={(e) => setCustomInputText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && processCustomInput(customInputText)}
                      placeholder="Type your response to PRIMA here... (e.g. 'I think 3/8' or '3/4')"
                      className="flex-grow border-2 border-[#1E293B] rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#81B29A]/50 bg-[#FAF8F5]"
                    />
                    <button
                      onClick={() => processCustomInput(customInputText)}
                      className="bg-[#1E293B] text-white border-2 border-[#1E293B] px-4 py-2.5 rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                    >
                      Send
                    </button>
                  </div>
                </div>
              )}

              {/* Dynamic visual aid cake-slicer for Scenario 3 or Student A's Denominator error walkthrough */}
              {((activeScenario === '3' && demoMode === 'interactive') || (demoMode === 'student_a' && demoStep >= 2 && demoStep <= 3)) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t-2 border-[#1E293B]/10 space-y-4"
                >
                  <div className="bg-[#E07A5F]/10 border-2 border-dashed border-[#E07A5F] rounded-2xl p-4">
                    <span className="text-[10px] font-black uppercase text-[#E07A5F] block mb-2 tracking-wide">
                      🎨 PRIMA Visual Slicing Aid (Activated)
                    </span>
                    <p className="text-xs font-semibold text-[#1E293B] mb-4">
                      PRIMA automatically deployed this tactile canvas. Tap/click divisions to eat cake pieces and see fractions visually!
                    </p>

                    {/* Cake Controls */}
                    <div className="flex gap-2 mb-4 justify-center">
                      {[2, 4, 8].map((slices) => (
                        <button
                          key={slices}
                          onClick={() => setCakeSlices(slices)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                            cakeSlices === slices
                              ? 'bg-[#F2CC8F] text-[#1E293B] border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]'
                              : 'bg-white text-[#1E293B] border-[#1E293B]/30 hover:bg-[#FAF8F5]'
                          }`}
                        >
                          {slices} Slices
                        </button>
                      ))}
                    </div>

                    {/* Slicing SVG */}
                    <div className="relative w-40 h-40 mx-auto">
                      <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-md">
                        {/* Outer cake crust */}
                        <circle cx="50" cy="50" r="45" fill="#E8D1B5" stroke="#1E293B" strokeWidth="2.5" />
                        
                        {/* Render cake divisions */}
                        {Array.from({ length: cakeSlices }).map((_, idx) => {
                          const angle = 360 / cakeSlices
                          const startAngle = idx * angle
                          const endAngle = (idx + 1) * angle
                          
                          // Convert polar to cartesian
                          const rad = Math.PI / 180
                          const x1 = 50 + 42 * Math.cos(startAngle * rad)
                          const y1 = 50 + 42 * Math.sin(startAngle * rad)
                          const x2 = 50 + 42 * Math.cos(endAngle * rad)
                          const y2 = 50 + 42 * Math.sin(endAngle * rad)
                          
                          const d = `M 50 50 L ${x1} ${y1} A 42 42 0 0 1 ${x2} ${y2} Z`
                          const isEaten = eatenSlices[idx]

                          return (
                            <path
                              key={idx}
                              d={d}
                              fill={isEaten ? '#FAF8F5' : '#E07A5F'}
                              stroke="#1E293B"
                              strokeWidth="1.5"
                              onClick={() => toggleCakeSlice(idx)}
                              className="hover:opacity-95 transition-opacity cursor-pointer"
                            />
                          )
                        })}

                        {/* Cream swirls */}
                        <circle cx="50" cy="50" r="4" fill="#1E293B" />
                      </svg>
                    </div>

                    {/* Fraction feedback */}
                    <div className="text-center mt-3 font-black text-xs text-[#1E293B]">
                      Eaten parts: {eatenSlices.filter(Boolean).length} / {cakeSlices} (
                      {(eatenSlices.filter(Boolean).length / cakeSlices).toFixed(2)} of cake)
                    </div>
                  </div>
                </motion.div>
              )}

            </div>

          </div>

        </div>

        {/* HACKATHON DEVELOPER / JUDGE DEBUG PANEL */}
        <div className="mt-12 bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(30,41,59,1)]">
          <div className="flex items-center gap-2 border-b-2 border-[#1E293B]/10 pb-4 mb-4">
            <span className="text-xl">🛠️</span>
            <div>
              <h4 className="font-black text-lg text-[#1E293B] font-display">PRIMA Brain: Live Developer & Judge Debug Panel</h4>
              <p className="text-xs text-[#1E293B]/50 font-bold">Shows the student profile model and misconception graph/DAG state live.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6 text-sm">
            {/* Student State */}
            <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4">
              <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-1">Student State</span>
              <div className="space-y-1.5 font-bold text-xs text-[#1E293B]">
                <div>Name: <span className="text-xs text-[#81B29A]">{studentState.name}</span></div>
                <div>Class: <span className="text-[#81B29A]">{studentState.class}</span></div>
                <div>Language: <span className="text-[#81B29A]">{lang}</span></div>
                <div>Engagement: <span className="text-[#81B29A]">{studentState.engagement}</span></div>
              </div>
            </div>

            {/* Pedagogical State */}
            <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4">
              <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-1">Pedagogical Decision</span>
              <div className="space-y-1.5 font-bold text-xs text-[#1E293B]">
                <div>Concept: <span className="text-xs text-[#E07A5F]">{studentState.concept}</span></div>
                <div>Mastery Score: <span className="text-[#E07A5F]">{studentState.mastery}%</span></div>
                <div>Status: <span className="text-[#E07A5F]">{studentState.status}</span></div>
              </div>
            </div>

            {/* Misconception Graph */}
            <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4">
              <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-1">Detected Misconception</span>
              <div className="space-y-1.5 font-bold text-xs text-[#1E293B]">
                <div className="truncate">ID: <span className="text-[#E07A5F] font-black">{studentState.misconception !== 'None' ? 'M001' : 'None'}</span></div>
                <div className="text-[11px] leading-tight">Details: <span className="text-[#E07A5F]">{studentState.misconception}</span></div>
                <div className="text-[11px] leading-tight">Intervention: <span className="text-[#81B29A]">{studentState.intervention}</span></div>
              </div>
            </div>

            {/* Verification State */}
            <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4">
              <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-1">Next Action</span>
              <div className="space-y-1.5 font-bold text-xs text-[#1E293B]">
                <div>Verification: <span className="text-[#81B29A]">{studentState.status === 'VERIFIED_MASTERED' ? 'Mastered' : 'Pending'}</span></div>
                <div>Next Level: <span className="text-[#81B29A]">{studentState.nextDifficulty}</span></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}


/* ═══════════════════════════════════════════════
   7. IMMERSIVE TEACHING SESSION (THE CORE AI MENTOR)
═══════════════════════════════════════════════ */

// Academic topic database for Classes 6-12 Socratic tutoring
const ACADEMIC_TOPICS = {
  Ratios: {
    title: "Class 6 Mathematics: Ratios & Proportions",
    question: "Find the ratio of 40 minutes to 2 hours in simplest form.",
    correctAnswer: "1:3",
    commonMistake: "40:2",
    conceptText: "Remember, ratio values must always compare identical units (minutes to minutes).",
    hints: [
      "First, convert 2 hours into minutes. How many minutes is that?",
      "2 hours = 120 minutes. Now write the ratio as 40 to 120.",
      "Simplify the fraction 40/120 by dividing both by 40: 40 ÷ 40 = 1 and 120 ÷ 40 = 3. So it is 1:3."
    ],
    studentAWalkthrough: [
      { step: 1, text: "I think the ratio is 40:2 or 20:1.", reply: "Not quite! You compared minutes directly to hours. We must convert hours to minutes first! Let's click Hint 1 to check how." },
      { step: 2, text: "Ah! 2 hours is 120 minutes. So 40:120.", reply: "Excellent step! Now simplify the ratio of 40 to 120 by dividing both by their greatest common divisor." },
      { step: 3, text: "Dividing by 40 gives 1:3!", reply: "Brilliant! 🎉 1:3 is the correct simplest ratio! Mastery level increased!" }
    ],
    studentBWalkthrough: [
      { step: 1, text: "The ratio is 1:3 because 2 hours is 120 minutes, and 40/120 simplifies to 1/3.", reply: "Spot on explanation! 🌟 Let's verify: what is the simplest ratio of 15 seconds to 2 minutes?" },
      { step: 2, text: "2 minutes is 120 seconds. 15/120 is 1:8.", reply: "Sensational! Mastery verified. Advancing to percentages." }
    ]
  },
  Percentages: {
    title: "Class 7 Mathematics: Percentages",
    question: "What is 15% of 80?",
    correctAnswer: "12",
    commonMistake: "15",
    conceptText: "Percent means per 100. Write 15% as 15/100 and multiply by 80.",
    hints: [
      "Write 15% as a fraction: 15/100 or 0.15.",
      "Multiply that fraction by 80: (15 * 80) / 100.",
      "15 * 80 = 1200. Now divide 1200 by 100."
    ],
    studentAWalkthrough: [
      { step: 1, text: "Is it 15?", reply: "Not quite. 15% of 80 means 15 hundredths of 80. Click Hint 1 to write it as a fraction." },
      { step: 2, text: "So 15/100 times 80.", reply: "Exactly! Now calculate 15 times 80 and then divide by 100." },
      { step: 3, text: "15 * 80 is 1200. Divided by 100 is 12!", reply: "Superb! 🎉 12 is correct. You got this! Mastery level increased!" }
    ],
    studentBWalkthrough: [
      { step: 1, text: "15% of 80 is 12.", reply: "Awesome! Can you explain your calculation?" },
      { step: 2, text: "Yes, 10% is 8, and 5% is 4. So 8 + 4 = 12.", reply: "Brilliant Socratic reasoning! 🌟 Mastery verified." }
    ]
  },
  Linear_Equations: {
    title: "Class 8 Mathematics: Linear Equations",
    question: "Solve: 3x - 7 = 14",
    correctAnswer: "7",
    commonMistake: "2.3",
    conceptText: "To solve linear equations, perform inverse operations on both sides to isolate the variable x.",
    hints: [
      "Let's isolate 3x first. What is the opposite of subtracting 7?",
      "Add 7 to both sides: 3x = 14 + 7 = 21.",
      "Now divide both sides by 3 to solve for x."
    ],
    studentAWalkthrough: [
      { step: 1, text: "x = 2.33 because I did 14 - 7 = 7, then 7 / 3.", reply: "Ah! You subtracted 7 instead of adding it. Since we had '- 7', the opposite operation is '+ 7'. Let's retry!" },
      { step: 2, text: "Oh, so 3x = 21.", reply: "Spot on! Now what operation isolates x from 3x?" },
      { step: 3, text: "Divide by 3, so x = 7!", reply: "Super! 🎉 You solved it! Linear equations mastery updated." }
    ],
    studentBWalkthrough: [
      { step: 1, text: "x = 7.", reply: "Excellent! Explain how you solved it." },
      { step: 2, text: "I added 7 to both sides to get 3x = 21, then divided by 3 to get 7.", reply: "Correct logic! 🌟 Mastery verified. Accelerating difficulty level." }
    ]
  },
  Geometry: {
    title: "Class 9 Mathematics: Geometry Proofs",
    question: "If the angles of a triangle are in ratio 2:3:5, what is the largest angle in degrees?",
    correctAnswer: "90",
    commonMistake: "50",
    conceptText: "The sum of all internal angles in a triangle is always 180 degrees.",
    hints: [
      "Let the angles be 2x, 3x, and 5x. Their sum must equal 180°.",
      "2x + 3x + 5x = 10x = 180°. Solve for x.",
      "x = 18. Multiply 18 by the largest ratio factor (5) to find the largest angle."
    ],
    studentAWalkthrough: [
      { step: 1, text: "I think it is 50 degrees because 5 is the largest.", reply: "Good guess, but the numbers represent ratios, not actual degrees! Remember, all three angles sum to 180°. Click Hint 1." },
      { step: 2, text: "So 2x + 3x + 5x = 180, meaning 10x = 180.", reply: "Perfect! Now solve for x." },
      { step: 3, text: "x is 18. So the largest angle is 5 * 18 = 90 degrees!", reply: "Fantastic! 🎉 You mastered it. The largest angle is 90° (a right angle)!" }
    ],
    studentBWalkthrough: [
      { step: 1, text: "The largest angle is 90 degrees.", reply: "Correct! Can you prove why?" },
      { step: 2, text: "The ratio sums to 10 parts. 180° / 10 = 18° per part. The largest is 5 parts, so 5 * 18 = 90°.", reply: "Elegant proof! 🌟 Mastery verified." }
    ]
  },
  Trigonometry: {
    title: "Class 10 Mathematics: Trigonometry Basics",
    question: "If sin(θ) = 3/5, what is cos(θ) in a right triangle?",
    correctAnswer: "4/5",
    commonMistake: "2/5",
    conceptText: "Use the Pythagorean identity: sin²(θ) + cos²(θ) = 1.",
    hints: [
      "Recall sin²(θ) + cos²(θ) = 1. So cos²(θ) = 1 - sin²(θ).",
      "cos²(θ) = 1 - (3/5)² = 1 - 9/25 = 16/25.",
      "Take the square root of 16/25 to find cos(θ)."
    ],
    studentAWalkthrough: [
      { step: 1, text: "Is it 2/5?", reply: "Not quite. Let's use the Pythagorean identity: sin²(θ) + cos²(θ) = 1. Click Hint 1 to start." },
      { step: 2, text: "So cos²(θ) = 1 - 9/25, which is 16/25.", reply: "Excellent! Now take the square root of 16/25 to solve for cos(θ)." },
      { step: 3, text: "The square root is 4/5!", reply: "Awesome! 🎉 4/5 (or 0.8) is correct! Trigonometry basics mastered." }
    ],
    studentBWalkthrough: [
      { step: 1, text: "cos(θ) is 4/5.", reply: "Superb! Can you explain using a 3-4-5 right triangle?" },
      { step: 2, text: "Yes! If opposite is 3 and hypotenuse is 5, the adjacent side must be 4 by Pythagoras. So cos(θ) = adjacent/hypotenuse = 4/5.", reply: "Fascinating Socratic explanation! 🌟 Mastery verified." }
    ]
  },
  Calculus: {
    title: "Class 11 & 12 Mathematics: Calculus Limits",
    question: "Evaluate the limit: lim (x → 3) of (x² - 9)/(x - 3).",
    correctAnswer: "6",
    commonMistake: "undefined",
    conceptText: "Direct substitution yields 0/0. Simplify by factoring the numerator first.",
    hints: [
      "Factor the numerator x² - 9 using the difference of squares.",
      "x² - 9 = (x - 3)(x + 3). Cancel out (x - 3).",
      "Now substitute x = 3 into the remaining term: (x + 3)."
    ],
    studentAWalkthrough: [
      { step: 1, text: "It is undefined because we divide by zero.", reply: "Direct substitution indeed gives 0/0! But we can simplify the expression first. Let's click Hint 1." },
      { step: 2, text: "Ah, the numerator factors to (x-3)(x+3), so it becomes just (x+3).", reply: "Exactly! Now take the limit as x approaches 3 of (x+3)." },
      { step: 3, text: "Substitute 3: 3 + 3 = 6!", reply: "Incredible! 🎉 The limit is 6. Calculus basics mastered!" }
    ],
    studentBWalkthrough: [
      { step: 1, text: "The limit is 6.", reply: "Correct! Explain why it's not undefined." },
      { step: 2, text: "Because (x-3) cancels out for all x not equal to 3, leaving x+3, which approaches 6 as x approaches 3.", reply: "Excellent limits description! 🌟 Mastery verified." }
    ]
  }
}

function ImmersiveTeachingSession({ 
  selectedClass, selectedSubject, selectedTopic, lang, exitSession 
}) {
  const isK5 = selectedClass === 'LKG' || selectedClass === 'UKG' || selectedClass === 'Class 1' || selectedClass === 'Class 2' || selectedClass === 'Class 3' || selectedClass === 'Class 4' || selectedClass === 'Class 5'

  // Socratic conversation states
  const [speakerState, setSpeakerState] = useState('idle') // 'idle' | 'listening' | 'speaking' | 'thinking'
  const [conversationHistory, setConversationHistory] = useState([])
  const [customText, setCustomText] = useState('')
  const [safetyTriggered, setSafetyTriggered] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

  // Visual aids details
  const [cakeSlices, setCakeSlices] = useState(4)
  const [eatenSlices, setEatenSlices] = useState([false, false, false, false])
  const [multGroups, setMultGroups] = useState(3)
  const [multItems, setMultItems] = useState(4)
  const [starsClicked, setStarsClicked] = useState(new Array(20).fill(false))

  // Academic Mode States (6-12)
  const [difficultyLevel, setDifficultyLevel] = useState(3)
  const [masteryScore, setMasteryScore] = useState(64)
  const [streak, setStreak] = useState(2)
  const [hintsShown, setHintsShown] = useState(0)
  const [masteryHistory, setMasteryHistory] = useState([50, 55, 52, 64])

  // Get current academic item or fallback to linear equations
  const activeKey = selectedTopic.includes('Fraction') ? 'Ratios' : selectedTopic.includes('Decimal') ? 'Percentages' : selectedTopic
  const topicData = ACADEMIC_TOPICS[activeKey] || ACADEMIC_TOPICS.Linear_Equations

  // Greeting dictionaries
  const dictGreetings = {
    Fractions: {
      English: "Hi Aarav! Let's slice some yummy pizza to learn Fractions! If we cut this pizza into 4 equal slices, what is one slice called?",
      'हिंदी': "नमस्ते आरव! भिन्न (Fractions) सीखने के लिए चलिए एक स्वादिष्ट केक काटते हैं! यदि हम केक को 4 बराबर भागों में काटते हैं, तो एक हिस्से को क्या कहेंगे?",
      'తెలుగు': "హాయ్ ఆరవ్! మనం ఒక కేక్‌ను కట్ చేద్దాం. కేక్‌ను 4 సమాన భాగాలుగా కోస్తే, ఒక భాగాన్ని ఏమంటారు?"
    },
    Decimals: {
      English: "Welcome Aarav! Let's learn decimals. Which number is larger: 0.4 or 0.15?",
      'हिंदी': "आरव! दशमलव के बारे में सीखते हैं। कौन सी संख्या बड़ी है: 0.4 या 0.15?",
      'తెలుగు': "ఆరవ్! దశాంశాల గురించి నేర్చుకుందాం. ఏ సంఖ్య పెద్దది: 0.4 లేదా 0.15?"
    },
    Multiplication: {
      English: "Hello Aarav! Let's play with groups. If we have 3 bags, and each bag has 4 shiny stars, how many stars do we have in total?",
      'हिंदी': "नमस्ते आरव! चलिए गुना (Multiplication) के समूहों से खेलते हैं। हमारे पास 3 समूह हैं, प्रत्येक में 4 चमकते तारे हैं, कुल कितने तारे होंगे?",
      'తెలుగు': "ఆరవ్! గుణకారం గురించి నేర్చుకుందాం. మన దగ్గర 3 గ్రూపులు ఉన్నాయి, ప్రతి గ్రూపులో 4 నక్షత్రాలు ఉంటే, మొత్తం ఎన్ని నక్షత్రాలు ఉంటాయి?"
    }
  }

  const getK5Greeting = () => {
    if (selectedTopic === 'Decimals') return dictGreetings.Decimals[lang] || dictGreetings.Decimals.English
    if (selectedTopic === 'Multiplication') return dictGreetings.Multiplication[lang] || dictGreetings.Multiplication.English
    return dictGreetings.Fractions[lang] || dictGreetings.Fractions.English
  }

  // Speak text-to-speech output
  const speakVoice = (txt) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(txt)
      if (lang === 'हिंदी') u.lang = 'hi-IN'
      else if (lang === 'తెలుగు') u.lang = 'te-IN'
      else u.lang = 'en-US'
      window.speechSynthesis.speak(u)
    }
  }

  // Setup initial conversation bubble
  useEffect(() => {
    const initGreet = isK5 ? getK5Greeting() : `Welcome to the Socratic learning session. Let's solve this math concept together. Question: ${topicData.question}`
    setConversationHistory([{ sender: 'prima', text: initGreet }])
    speakVoice(initGreet)
  }, [selectedTopic, selectedClass])

  // Browser speech recognition
  const triggerVoiceInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRec) {
      alert("Voice speech recognition is not supported in this browser. Please type below!")
      return
    }
    const rec = new SpeechRec()
    rec.lang = lang === 'हिंदी' ? 'hi-IN' : lang === 'తెలుగు' ? 'te-IN' : 'en-US'
    rec.interimResults = false
    
    setSpeakerState('listening')
    rec.onresult = (e) => {
      const txt = e.results[0][0].transcript
      setCustomText(txt)
      setSpeakerState('thinking')
      setTimeout(() => processInput(txt), 1000)
    }
    rec.onerror = () => setSpeakerState('idle')
    rec.onend = () => { if (speakerState === 'listening') setSpeakerState('idle') }
    rec.start()
  }

  // Predefined safety trigger response
  const triggerPredefinedSafety = () => {
    setSafetyTriggered(true)
    const safetyMsg = lang === 'हिंदी'
      ? "मुझे यह सुनकर दुख हुआ। कृपया किसी भरोसेमंद वयस्क से बात करें। मैं यहाँ आपका इंतजार करूँगा।"
      : lang === 'తెలుగు' ? "నేను వింటున్నాను. దయచేసి మీ పెద్దలతో మాట్లాడండి. నేను ఇక్కడే ఉంటాను."
      : "I'm here for you Aarav. It's really important to talk to a parent or trusted adult when you feel scared or unsafe. I will wait here."
    
    setConversationHistory(prev => [
      ...prev,
      { sender: 'student', text: "I feel scared and unsafe..." },
      { sender: 'prima', text: safetyMsg }
    ])
    setSpeakerState('speaking')
    speakVoice(safetyMsg)
    setTimeout(() => setSpeakerState('idle'), 4000)
  }

  // Process voice/text student responses
  const processInput = (text) => {
    if (!text.trim()) return
    setSpeakerState('thinking')

    const lower = text.toLowerCase()
    
    // Safety check
    const isSafety = ['hurt', 'scared', 'cry', 'alone', 'danger', 'abuse', 'दर्द', 'डर', 'భయం'].some(word => lower.includes(word))
    if (isSafety) {
      triggerPredefinedSafety()
      return
    }

    let responseText = ""
    
    if (isK5) {
      // MODE A: K-5 Socratic responses
      if (selectedTopic === 'Fractions') {
        if (lower.includes('one fourth') || lower.includes('1/4') || lower.includes('चौथाई') || lower.includes('నాలుగో వంతు')) {
          responseText = "Super job! 🍕 One slice of four is indeed one-fourth! Now, what happens if we eat 2 slices? How much is left?"
          setCakeSlices(4)
        } else if (lower.includes('3/8') || (lower.includes('denominator') && lower.includes('add'))) {
          responseText = "Ah, you added the denominators! Remember, the denominator just represents slice size. Look at the cake visualizer below!"
        } else {
          responseText = "Interesting! Let's slice the cake below to verify."
        }
      } else if (selectedTopic === 'Decimals') {
        if (lower.includes('0.15') || lower.includes('fifteen')) {
          responseText = "Interesting! Many students think 0.15 is larger because 15 > 4. But look at the shaded grids below! Which one covers more area?"
        } else if (lower.includes('0.4') || lower.includes('four tenths')) {
          responseText = "Bingo! 0.4 represents 4 tenths, which is 40 hundredths. That covers much more area than 15 hundredths!"
        } else {
          responseText = "Let's look at the decimal shading grids below to see how the place values compare!"
        }
      } else {
        // Multiplication
        if (lower.includes('12') || lower.includes('बारह') || lower.includes('పన్నెండు')) {
          responseText = "Fantastic! 🌟 3 bags with 4 stars each gives 12 stars! Try clicking the stars in the boxes below to count them!"
        } else {
          responseText = "Let's count: 4 stars in bag one, 4 in bag two, and 4 in bag three. What does that add up to?"
        }
      }
    } else {
      // MODE B: 6-12 Academic responses
      const isCorrect = lower.includes(topicData.correctAnswer.toLowerCase())
      const isCommonMistake = lower.includes(topicData.commonMistake.toLowerCase())

      if (isCorrect) {
        responseText = `Brilliant! ${topicData.correctAnswer} is correct. You showed great reasoning! Can you explain your steps?`
        setStreak(prev => prev + 1)
        setMasteryScore(prev => {
          const next = Math.min(prev + 8, 98)
          setMasteryHistory(hist => [...hist, next])
          return next
        })
      } else if (isCommonMistake) {
        responseText = `Not quite. You made a common error: ${topicData.conceptText} Let's try again with Hint 1!`
        setStreak(0)
        setMasteryScore(prev => {
          const next = Math.max(prev - 5, 20)
          setMasteryHistory(hist => [...hist, next])
          return next
        })
      } else {
        responseText = "Interesting step. Let's work backward or ask for a Hint to verify."
      }
    }

    setConversationHistory(prev => [
      ...prev,
      { sender: 'student', text: text },
      { sender: 'prima', text: responseText }
    ])
    setCustomText('')
    setSpeakerState('speaking')
    speakVoice(responseText)
    setTimeout(() => setSpeakerState('idle'), 4000)
  }

  // Walkthrough sequences (Student A / Student B)
  const startWalkthrough = (mode, step) => {
    setActiveStep(step)
    setSafetyTriggered(false)
    let sText = ""
    let pText = ""

    if (isK5) {
      // K-5 walkthroughs
      if (selectedTopic === 'Fractions') {
        if (mode === 'student_a') {
          if (step === 1) {
            pText = getK5Greeting()
            setConversationHistory([{ sender: 'prima', text: pText }])
          } else if (step === 2) {
            sText = "I think 2/4 + 1/4 = 3/8 because 2+1=3 and 4+4=8."
            pText = "No stress Aarav! But did the size of the slices change when we combined them? Let's check the cake visualizer below."
            setCakeSlices(4)
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 3) {
            sText = "Oh! Dividing into 8 slices makes them smaller! The size stays 4."
            pText = "Perfect! So what is the actual sum of 2 slices of size 4 and 1 slice of size 4?"
            setConversationHistory([
              { sender: 'student', text: "Combining slices doesn't change their size..." },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 4) {
            sText = "It is 3/4!"
            pText = "Wonderful! Mastery Verified Aarav! Excellent reasoning."
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          }
        } else {
          // Confident student
          if (step === 1) {
            pText = getK5Greeting()
            setConversationHistory([{ sender: 'prima', text: pText }])
          } else if (step === 2) {
            sText = "It is 1/4, and if we eat two pieces it is 2/4 which is half."
            pText = "Fantastic Aarav! Would 1/2 still be bigger than 1/10? Why?"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 3) {
            sText = "Yes, because splitting into 2 parts gives much larger pieces than splitting into 10 parts!"
            pText = "Exceptional reasoning! Mastery verified. Advancing to algebraic variables."
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          }
        }
      } else if (selectedTopic === 'Decimals') {
        if (mode === 'student_a') {
          if (step === 1) {
            pText = getK5Greeting()
            setConversationHistory([{ sender: 'prima', text: pText }])
          } else if (step === 2) {
            sText = "0.15 is bigger because 15 is bigger than 4."
            pText = "Good try Aarav! But look at the grids below. 0.4 represents 4 tenths (40 blocks shaded) while 0.15 is only 15 blocks. See the difference?"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 3) {
            sText = "Oh, I see! 0.4 is actually 40 blocks out of 100! So 0.4 is larger."
            pText = "Perfect! Let's verify: is 0.3 still bigger than 0.08? Why?"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 4) {
            sText = "Yes, because 0.3 is 30 hundredths and 0.08 is only 8 hundredths!"
            pText = "Sensational! Mastery verified."
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          }
        } else {
          if (step === 1) {
            pText = getK5Greeting()
            setConversationHistory([{ sender: 'prima', text: pText }])
          } else if (step === 2) {
            sText = "0.4 is larger because it equals 40 hundredths, whereas 0.15 is 15 hundredths."
            pText = "Exactly! Let's verify: is 0.3 bigger than 0.08? Why?"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 3) {
            sText = "Yes, 0.3 is 30 hundredths and 0.08 is 8 hundredths."
            pText = "Perfect explanation Aarav! Mastery verified. Advancing to negative decimals."
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          }
        }
      } else {
        // Multiplication
        if (mode === 'student_a') {
          if (step === 1) {
            pText = getK5Greeting()
            setConversationHistory([{ sender: 'prima', text: pText }])
          } else if (step === 2) {
            sText = "I think it is 7 because 3 + 4 = 7."
            pText = "Ah! That is adding. But multiplication means groups of items. We have 3 bags, and EACH bag has 4 stars. Count them in the boxes below!"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 3) {
            sText = "Oh, so 4 + 4 + 4. That is 12!"
            pText = "Spot on! Yes, repeated addition is multiplication! 3 times 4 is 12!"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 4) {
            sText = "So 4 groups of 5 would be 20 stars?"
            pText = "Amazing! You verified the concept! Mastery verified Aarav."
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          }
        } else {
          if (step === 1) {
            pText = getK5Greeting()
            setConversationHistory([{ sender: 'prima', text: pText }])
          } else if (step === 2) {
            sText = "It is 12 stars, because 3 groups of 4 equals 12."
            pText = "Perfect! What if we have 5 groups of 4 stars? How many stars total?"
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          } else if (step === 3) {
            sText = "That would be 20 stars total."
            pText = "Fantastic calculation! Mastery verified. Accelerating to basic algebraic terms."
            setConversationHistory([
              { sender: 'student', text: sText },
              { sender: 'prima', text: pText }
            ])
          }
        }
      }
    } else {
      // 6-12 walkthroughs
      const data = topicData
      if (mode === 'student_a') {
        if (step === 1) {
          pText = `Let's solve this math concept together. Question: ${data.question}`
          setConversationHistory([{ sender: 'prima', text: pText }])
        } else if (step === 2) {
          sText = data.studentAWalkthrough[0].text
          pText = data.studentAWalkthrough[0].reply
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          setHintsShown(1)
        } else if (step === 3) {
          sText = data.studentAWalkthrough[1].text
          pText = data.studentAWalkthrough[1].reply
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          setHintsShown(2)
        } else if (step === 4) {
          sText = data.studentAWalkthrough[2].text
          pText = data.studentAWalkthrough[2].reply
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          setMasteryScore(78)
          setMasteryHistory(prev => [...prev, 78])
        }
      } else {
        // Confident learner
        if (step === 1) {
          pText = `Let's solve this math concept together. Question: ${data.question}`
          setConversationHistory([{ sender: 'prima', text: pText }])
        } else if (step === 2) {
          sText = data.studentBWalkthrough[0].text
          pText = data.studentBWalkthrough[0].reply
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          setMasteryScore(82)
          setMasteryHistory(prev => [...prev, 82])
        } else if (step === 3) {
          sText = data.studentBWalkthrough[1].text
          pText = data.studentBWalkthrough[1].reply
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          setMasteryScore(95)
          setMasteryHistory(prev => [...prev, 95])
          setDifficultyLevel(4)
        }
      }
    }

    setSpeakerState('speaking')
    speakVoice(pText)
    setTimeout(() => setSpeakerState('idle'), 3500)
  }

  // Draw Waveform monitor
  const renderWave = () => {
    const heights = [4, 12, 18, 28, 32, 24, 18, 10, 4, 12, 20, 26, 30, 18, 12, 6]
    const color = speakerState === 'listening' ? 'bg-[#E07A5F]' : 'bg-[#81B29A]'
    const isAnimating = speakerState !== 'idle'

    return (
      <div className="flex items-center justify-center gap-1.5 h-14 w-full">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            animate={isAnimating ? { height: [4, h * 1.5, 4] } : { height: 6 }}
            transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.03 }}
            className={`w-2 rounded-full ${color}`}
            style={{ height: '6px' }}
          />
        ))}
      </div>
    )
  }

  // Render K-5 Pizza
  const toggleCake = (idx) => {
    const updated = [...eatenSlices]
    updated[idx] = !updated[idx]
    setEatenSlices(updated)
  }

  // Render Multiplication Groups
  const toggleStar = (idx) => {
    const updated = [...starsClicked]
    updated[idx] = !updated[idx]
    setStarsClicked(updated)
  }

  // Render SVG Line Graph for 6-12 Mastery curve
  const renderMasteryGraph = () => {
    const width = 240
    const height = 110
    const maxVal = 100
    const padding = 15

    const points = masteryHistory.map((val, idx) => {
      const x = padding + (idx * (width - 2 * padding)) / Math.max(masteryHistory.length - 1, 1)
      const y = height - padding - (val * (height - 2 * padding)) / maxVal
      return { x, y, val }
    })

    const polylinePath = points.map(p => `${p.x},${p.y}`).join(' ')

    return (
      <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4">
        <span className="text-[9px] font-black text-[#1E293B]/40 uppercase tracking-wider block mb-2">Mastery Feedback Curve</span>
        <svg width="100%" height={height} className="overflow-visible">
          {/* Grid lines */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#1E293B" strokeWidth="1.5" />
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#1E293B" strokeWidth="1.5" />

          {/* Dotted lines */}
          <line x1={padding} y1={height/2} x2={width - padding} y2={height/2} stroke="#1E293B" strokeWidth="1" strokeDasharray="3" opacity="0.2" />

          {/* Polyline Path */}
          {points.length > 1 && (
            <polyline
              fill="none"
              stroke="#81B29A"
              strokeWidth="3"
              points={polylinePath}
            />
          )}

          {/* Point dots */}
          {points.map((p, idx) => (
            <g key={idx}>
              <circle cx={p.x} cy={p.y} r="5" fill="#FAF8F5" stroke="#1E293B" strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="2.5" fill={idx === points.length - 1 ? '#E07A5F' : '#81B29A'} />
              <text x={p.x} y={p.y - 8} fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1E293B">
                {p.val}%
              </text>
              <text x={p.x} y={height - 3} fontSize="7" fontWeight="black" fill="#1E293B" opacity="0.5" textAnchor="middle">
                Q{idx+1}
              </text>
            </g>
          ))}
        </svg>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] p-4 sm:p-8 flex flex-col justify-between selection:bg-[#F2CC8F]">
      
      {/* HEADER */}
      <header className="flex items-center justify-between border-b-2 border-[#1E293B] pb-4 mb-6">
        <button
          onClick={exitSession}
          className="px-4 py-2 bg-white border-2 border-[#1E293B] rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] active:translate-y-[1px] transition-all cursor-pointer flex items-center gap-1.5"
        >
          ← Exit Session
        </button>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center font-bold">
            🤖
          </div>
          <span className="font-black text-sm tracking-wide font-display text-[#1E293B]">
            PRIMA {isK5 ? 'Sprouts (K-5)' : 'Academic (6-12)'}
          </span>
        </div>
      </header>

      {/* DUAL STUDENT CONTROLLER (FOR JUDGES) */}
      <div className="bg-[#F2CC8F]/30 border-2 border-[#1E293B] rounded-2xl p-4 text-center max-w-xl mx-auto shadow-sm mb-6 w-full">
        <span className="text-[9px] font-black uppercase text-[#1E293B]/60 tracking-wider block mb-2">
          Judge Demo Controller (Walkthrough Step Selector)
        </span>
        <div className="flex flex-wrap justify-center gap-3">
          <div className="w-full sm:w-auto flex items-center gap-2 justify-center border-b sm:border-b-0 sm:border-r border-[#1E293B]/10 pb-2 sm:pb-0 sm:pr-4">
            <span className="text-xs font-bold text-[#E07A5F]">👦 Student A: Struggler</span>
            {[1, 2, 3, 4].map(step => (
              <button
                key={step}
                onClick={() => startWalkthrough('student_a', step)}
                className={`w-7 h-7 rounded-full text-xs font-black border transition-all cursor-pointer ${
                  activeStep === step ? 'bg-[#E07A5F] text-white border-[#1E293B] shadow-sm' : 'bg-white border-[#1E293B]/20 hover:bg-[#FAF8F5]'
                }`}
              >
                {step}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-auto flex items-center gap-2 justify-center pl-2">
            <span className="text-xs font-bold text-[#81B29A]">👧 Student B: Confident</span>
            {[1, 2, 3].map(step => (
              <button
                key={step}
                onClick={() => startWalkthrough('student_b', step)}
                className={`w-7 h-7 rounded-full text-xs font-black border transition-all cursor-pointer ${
                  activeStep === step ? 'bg-[#81B29A] text-white border-[#1E293B] shadow-sm' : 'bg-white border-[#1E293B]/20 hover:bg-[#FAF8F5]'
                }`}
              >
                {step}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CORE INTERACTION SECTION */}
      <div className="flex-grow grid lg:grid-cols-12 gap-8 items-stretch mb-6">
        
        {/* LEFT COLUMN: ACTIVE VISUAL AID CONTAINER */}
        <div className="lg:col-span-6 bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex flex-col justify-between">
          <div>
            <span className="text-xs font-black uppercase text-[#1E293B]/40 block mb-1">
              {isK5 ? '🎨 Socratic Visual Canvas' : '📐 Academic Workstation'}
            </span>
            <h3 className="font-black text-lg text-[#1E293B] mb-4">
              {isK5 ? (selectedTopic === 'Fractions' ? '🍕 Slicing Pizza' : selectedTopic === 'Decimals' ? '🔢 Shading place values' : '🍎 Star Groups') : topicData.title}
            </h3>
          </div>

          <div className="flex-grow flex items-center justify-center min-h-[220px]">
            {isK5 ? (
              // MODE A: K-5 VISUAL AIDS
              selectedTopic === 'Fractions' ? (
                <div className="text-center w-full">
                  <p className="text-xs text-[#1E293B]/60 mb-4 font-semibold">
                    Divide the cake. Tap cake slices to eat them. See the sizes change!
                  </p>
                  <div className="flex gap-2 justify-center mb-6">
                    {[2, 4, 8].map(slices => (
                      <button
                        key={slices}
                        onClick={() => { setCakeSlices(slices); setEatenSlices(new Array(slices).fill(false)); }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 cursor-pointer transition-all ${
                          cakeSlices === slices ? 'bg-[#F2CC8F] border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]' : 'bg-white border-[#1E293B]/10 hover:bg-[#FAF8F5]'
                        }`}
                      >
                        {slices} Slices
                      </button>
                    ))}
                  </div>

                  <div className="w-40 h-40 mx-auto relative mb-4">
                    <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-md">
                      <circle cx="50" cy="50" r="45" fill="#E8D1B5" stroke="#1E293B" strokeWidth="2.5" />
                      {Array.from({ length: cakeSlices }).map((_, idx) => {
                        const angle = 360 / cakeSlices
                        const startAngle = idx * angle
                        const endAngle = (idx + 1) * angle
                        const rad = Math.PI / 180
                        const x1 = 50 + 42 * Math.cos(startAngle * rad)
                        const y1 = 50 + 42 * Math.sin(startAngle * rad)
                        const x2 = 50 + 42 * Math.cos(endAngle * rad)
                        const y2 = 50 + 42 * Math.sin(endAngle * rad)
                        
                        const d = `M 50 50 L ${x1} ${y1} A 42 42 0 0 1 ${x2} ${y2} Z`
                        const isEaten = eatenSlices[idx]

                        return (
                          <path
                            key={idx}
                            d={d}
                            fill={isEaten ? '#FAF8F5' : '#E07A5F'}
                            stroke="#1E293B"
                            strokeWidth="1.5"
                            onClick={() => toggleCake(idx)}
                            className="hover:opacity-95 transition-all cursor-pointer"
                          />
                        )
                      })}
                      <circle cx="50" cy="50" r="4" fill="#1E293B" />
                    </svg>
                  </div>

                  <div className="text-xs font-black text-[#1E293B]">
                    Eaten Slices: {eatenSlices.filter(Boolean).length} / {cakeSlices} (Fraction: {eatenSlices.filter(Boolean).length}/{cakeSlices})
                  </div>
                </div>
              ) : selectedTopic === 'Decimals' ? (
                <div className="w-full text-center">
                  <p className="text-xs text-[#1E293B]/60 mb-4 font-semibold">
                    Compare 0.4 (40 hundredths) and 0.15 (15 hundredths) side-by-side.
                  </p>
                  <DecimalPlaceValueGrid value1={decimalsValue1} value2={decimalsValue2} />
                </div>
              ) : (
                // K-5 Multiplication (Groups)
                <div className="text-center w-full">
                  <p className="text-xs text-[#1E293B]/60 mb-4 font-semibold">
                    Adjust group quantities. Tap stars in each bag to count them!
                  </p>
                  <div className="flex gap-4 justify-center mb-6">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold">Bags (Groups):</span>
                      <select 
                        value={multGroups} 
                        onChange={(e) => { setMultGroups(Number(e.target.value)); setStarsClicked(new Array(20).fill(false)); }}
                        className="border-2 border-[#1E293B] rounded-lg px-2 py-1 text-xs font-bold"
                      >
                        {[2, 3, 4].map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold">Stars per bag:</span>
                      <select 
                        value={multItems} 
                        onChange={(e) => { setMultItems(Number(e.target.value)); setStarsClicked(new Array(20).fill(false)); }}
                        className="border-2 border-[#1E293B] rounded-lg px-2 py-1 text-xs font-bold"
                      >
                        {[2, 3, 4, 5].map(i => <option key={i} value={i}>{i}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Bags container */}
                  <div className="flex justify-center gap-4 flex-wrap">
                    {Array.from({ length: multGroups }).map((_, gIdx) => (
                      <div key={gIdx} className="bg-white border-2 border-[#1E293B] rounded-2xl p-3 shadow-sm min-w-[100px]">
                        <span className="text-[10px] font-black text-[#1E293B]/40 uppercase block mb-1">Bag {gIdx + 1}</span>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {Array.from({ length: multItems }).map((_, iIdx) => {
                            const starIdx = gIdx * 5 + iIdx
                            const isClicked = starsClicked[starIdx]
                            return (
                              <button
                                key={iIdx}
                                onClick={() => toggleStar(starIdx)}
                                className={`text-lg transition-transform cursor-pointer border-0 bg-transparent ${
                                  isClicked ? 'scale-125 opacity-100' : 'opacity-40 hover:opacity-80'
                                }`}
                              >
                                ⭐
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs font-black text-[#1E293B] mt-4">
                    {multGroups} groups of {multItems} = {multGroups * multItems} stars total! Clicked: {starsClicked.filter(Boolean).length}
                  </div>
                </div>
              )
            ) : (
              // MODE B: 6-12 ACADEMIC WORKSPACE
              <div className="w-full space-y-6">
                <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-6 text-center">
                  <span className="text-[10px] font-black uppercase text-[#81B29A] block mb-1">Active Problem</span>
                  <div className="text-lg sm:text-xl font-black font-display text-[#1E293B]">
                    {topicData.question}
                  </div>
                </div>

                {/* Progressive Hints box */}
                <div className="bg-[#F2CC8F]/15 border-2 border-dashed border-[#F2CC8F] rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-black text-[#E07A5F]">💡 Socratic Progressive Hints</span>
                    <button
                      onClick={() => setHintsShown(prev => Math.min(prev + 1, 3))}
                      className="px-2 py-1 bg-white border border-[#1E293B] rounded-lg text-[9px] font-black hover:bg-[#FAF8F5] cursor-pointer"
                    >
                      Get Hint
                    </button>
                  </div>
                  {hintsShown === 0 ? (
                    <p className="text-[10px] text-[#1E293B]/60 font-semibold italic">Stuck? Click 'Get Hint' for a gentle pedagogical clue!</p>
                  ) : (
                    <div className="space-y-1.5 text-xs text-[#1E293B] font-semibold">
                      {Array.from({ length: hintsShown }).map((_, i) => (
                        <p key={i}>
                          <span className="text-[#81B29A] font-black">Hint {i+1}:</span> {topicData.hints[i]}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Telemetry panel */}
          <div className="border-t border-[#1E293B]/10 pt-4 mt-4 grid sm:grid-cols-2 gap-4">
            <div>
              <span className="text-[9px] font-black uppercase text-[#1E293B]/40 block mb-1">Vocal Waveform Monitor</span>
              {renderWave()}
            </div>

            <div>
              <span className="text-[9px] font-black uppercase text-[#1E293B]/40 block mb-1">
                {isK5 ? 'Mood Check' : 'Telemetry Status'}
              </span>
              {isK5 ? (
                <div className="inline-flex items-center gap-1.5 bg-[#FAF8F5] border border-[#1E293B]/20 rounded-xl px-3 py-1.5 text-xs font-black text-[#1E293B]">
                  <span>🟢</span>
                  <span>Aarav is happy & engaged</span>
                </div>
              ) : (
                <div className="space-y-1 text-[10px] font-black text-[#1E293B]/80">
                  <p>🔥 Streak: {streak} correct in a row</p>
                  <p>📊 Mastery Level: {masteryScore}%</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SOCRATIC CHAT CONSOLE */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Mode-specific progress indicators */}
          {!isK5 && renderMasteryGraph()}

          {/* Dialogue chat log */}
          <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex-grow flex flex-col justify-between min-h-[300px]">
            
            <div className="space-y-4 max-h-[320px] overflow-y-auto">
              <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-2">
                Tutoring Transcript
              </span>

              {conversationHistory.map((chat, idx) => (
                <div key={idx} className={`flex items-start gap-3 ${chat.sender === 'prima' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-xl border-2 border-[#1E293B] flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                    chat.sender === 'prima' ? 'bg-[#1E293B] text-white' : 'bg-[#F2CC8F] text-[#1E293B]'
                  }`}>
                    {chat.sender === 'prima' ? '⭐' : '👦'}
                  </div>
                  <div className={`border-2 border-[#1E293B] rounded-2xl px-4 py-2.5 max-w-sm ${
                    chat.sender === 'prima' ? 'bg-[#81B29A]/15 border-[#81B29A] rounded-tr-none' : 'bg-[#FAF8F5] rounded-tl-none'
                  }`}>
                    <span className={`text-[8px] font-black uppercase block mb-0.5 ${chat.sender === 'prima' ? 'text-[#81B29A]' : 'text-[#1E293B]/40'}`}>
                      {chat.sender === 'prima' ? 'PRIMA Mentor' : 'Aarav'}
                    </span>
                    <p className="font-bold text-xs text-[#1E293B] leading-relaxed">{chat.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Response Input panel */}
            <div className="border-t border-[#1E293B]/10 pt-4 space-y-4">
              
              {/* Presets helpers */}
              <div className="flex flex-wrap gap-2 justify-center">
                {isK5 ? (
                  selectedTopic === 'Fractions' ? (
                    <>
                      <button
                        onClick={() => processInput("I think 2/4 + 1/4 = 3/8 because we add denominators!")}
                        className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                      >
                        🍕 Denominator addition mistake (3/8)
                      </button>
                      <button
                        onClick={() => processInput("The answer is 3/4")}
                        className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                      >
                        🍕 Correct Answer (3/4)
                      </button>
                    </>
                  ) : selectedTopic === 'Decimals' ? (
                    <>
                      <button
                        onClick={() => processInput("0.15 is bigger because 15 is larger than 4")}
                        className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                      >
                        🔢 Longer decimal error (0.15)
                      </button>
                      <button
                        onClick={() => processInput("0.4 is larger because it equals 40 hundredths")}
                        className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                      >
                        🔢 Correct Answer (0.4)
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => processInput("It is 7 because 3 + 4 = 7")}
                        className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                      >
                        🍎 Addition instead of multiply (7)
                      </button>
                      <button
                        onClick={() => processInput("It is 12 stars in total")}
                        className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                      >
                        🍎 Correct Answer (12)
                      </button>
                    </>
                  )
                ) : (
                  // Academic modes answers presets
                  <>
                    <button
                      onClick={() => processInput(`My answer is ${topicData.commonMistake}`)}
                      className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer text-[#E07A5F]"
                    >
                      ✏️ Simulate common misconception
                    </button>
                    <button
                      onClick={() => processInput(`My answer is ${topicData.correctAnswer}`)}
                      className="bg-white border border-[#1E293B] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer text-[#81B29A]"
                    >
                      ✏️ Simulate correct solution
                    </button>
                  </>
                )}

                <button
                  onClick={triggerPredefinedSafety}
                  className="bg-[#E07A5F]/10 border border-[#E07A5F] text-[#E07A5F] px-2.5 py-1 rounded-xl text-[9px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(224,122,95,1)] hover:-translate-y-[1px] cursor-pointer"
                >
                  ⚠️ Simulate distress red flag
                </button>
              </div>

              {/* Input block */}
              <div className="flex gap-2">
                <button
                  onClick={triggerVoiceInput}
                  className={`w-10 h-10 rounded-xl border-2 border-[#1E293B] flex items-center justify-center transition-all cursor-pointer ${
                    speakerState === 'listening' ? 'bg-[#E07A5F] text-white animate-pulse' : 'bg-[#F2CC8F] text-[#1E293B]'
                  }`}
                >
                  <Mic size={16} />
                </button>
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && processInput(customText)}
                  placeholder={speakerState === 'listening' ? 'Listening...' : 'Type response to PRIMA...'}
                  className="flex-grow border-2 border-[#1E293B] rounded-xl px-4 py-2 text-xs font-semibold bg-[#FAF8F5]"
                  disabled={speakerState === 'listening'}
                />
                <button
                  onClick={() => processInput(customText)}
                  className="bg-[#1E293B] text-white border-2 border-[#1E293B] px-4 py-2 rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
                >
                  Send
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

function DecimalPlaceValueGrid({ value1, value2 }) {
  const cells1 = Array.from({ length: 100 }).map((_, i) => i < (value1 * 100))
  const cells2 = Array.from({ length: 100 }).map((_, i) => i < (value2 * 100))

  return (
    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center my-4">
      {/* Grid 1 */}
      <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 shadow-sm w-44">
        <div className="text-xs font-black text-center text-[#1E293B] mb-2">
          0.4 (40 hundredths)
        </div>
        <div className="grid grid-cols-10 gap-0.5 border border-[#1E293B] p-1 bg-[#FAF8F5]">
          {cells1.map((shaded, idx) => (
            <div 
              key={idx} 
              className={`aspect-square w-3 rounded-xs border border-[#1E293B]/10 ${
                shaded ? 'bg-[#81B29A]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="text-xl font-black text-[#1E293B]">&gt;</div>

      {/* Grid 2 */}
      <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 shadow-sm w-44">
        <div className="text-xs font-black text-center text-[#1E293B] mb-2">
          0.15 (15 hundredths)
        </div>
        <div className="grid grid-cols-10 gap-0.5 border border-[#1E293B] p-1 bg-[#FAF8F5]">
          {cells2.map((shaded, idx) => (
            <div 
              key={idx} 
              className={`aspect-square w-3 rounded-xs border border-[#1E293B]/10 ${
                shaded ? 'bg-[#E07A5F]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function AppDashboard({ 
  lang, setLang, activeMode, setActiveMode, 
  appTab, setAppTab, selectedClass, setSelectedClass, 
  selectedSubject, setSelectedSubject, selectedTopic, setSelectedTopic, exitApp 
}) {

  // Socratic conversation states
  const [isTeachingSessionActive, setIsTeachingSessionActive] = useState(appTab === 'session')
  const [speakerState, setSpeakerState] = useState('idle') // 'idle' | 'student_speaking' | 'prima_speaking' | 'listening' | 'thinking'
  const [conversationHistory, setConversationHistory] = useState([])
  const [customText, setCustomText] = useState('')
  const [safetyTriggered, setSafetyTriggered] = useState(false)
  const [cakeSlices, setCakeSlices] = useState(4)
  const [eatenSlices, setEatenSlices] = useState([false, false, false, false])
  const [decimalsValue1, setDecimalsValue1] = useState(0.4)
  const [decimalsValue2, setDecimalsValue2] = useState(0.15)
  const [activeStep, setActiveStep] = useState(0)
  
  // Student state
  const [student, setStudent] = useState({
    name: "Aarav",
    class: selectedClass,
    mastery: { Fractions: 72, Decimals: 45, Multiplication: 91 },
    misconception: "None",
    status: "PROVISIONAL",
    intervention: "None",
    verification: "Pending",
    nextDifficulty: "Level 2",
    engagement: "Good",
    mood: "Confident & Happy",
    moodBadge: "🟢",
    confidence: 85
  })

  // Dynamic greetings per language
  const greetText = {
    English: `Hi Aarav! Let's continue our Socratic journey. What is 2/4 + 1/4? Tell me what you think!`,
    'हिंदी': `नमस्ते आरव! चलिए हमारी सॉक्रेटिक यात्रा शुरू करते हैं। 2/4 + 1/4 का मान क्या है? मुझे बताओ!`,
    'తెలుగు': `హాయ్ ఆరవ్! మన సాక్రటిక్ ప్రయాణాన్ని ప్రారంభిద్దాం. 2/4 + 1/4 ఎంత? నీకు ఏమనిపిస్తుందో చెప్పు!`
  }

  const greetDecimalsText = {
    English: `Welcome Aarav! Let's learn decimals. Which number is larger: 0.4 or 0.15?`,
    'हिंदी': `आरव! दशमलव के बारे में सीखते हैं। कौन सी संख्या बड़ी है: 0.4 या 0.15?`,
    'తెలుగు': `ఆరవ్! దశాంశాల గురించి నేర్చుకుందాం. ఏ సంఖ్య పెద్దది: 0.4 లేదా 0.15?`
  }

  // Speak voice output
  const speakVoice = (txt) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(txt)
      if (lang === 'हिंदी') u.lang = 'hi-IN'
      else if (lang === 'తెలుగు') u.lang = 'te-IN'
      else u.lang = 'en-US'
      window.speechSynthesis.speak(u)
    }
  }

  // Trigger custom microphone voice input
  const triggerVoiceInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRec) {
      alert("Voice speech recognition is not supported in this browser. Please type below!")
      return
    }
    const rec = new SpeechRec()
    rec.lang = lang === 'हिंदी' ? 'hi-IN' : lang === 'తెలుగు' ? 'te-IN' : 'en-US'
    rec.interimResults = false
    rec.maxAlternatives = 1

    setSpeakerState('listening')
    rec.onresult = (e) => {
      const txt = e.results[0][0].transcript
      setCustomText(txt)
      setSpeakerState('thinking')
      setTimeout(() => processInput(txt), 1000)
    }
    rec.onerror = () => setSpeakerState('idle')
    rec.onend = () => { if (speakerState === 'listening') setSpeakerState('idle') }
    rec.start()
  }

  const processInput = (text) => {
    if (!text.trim()) return
    setSpeakerState('thinking')

    // Safety checks
    const lower = text.toLowerCase()
    const isSafety = ['hurt', 'scared', 'cry', 'alone', 'danger', 'abuse', 'दर्द', 'डर', 'భయం'].some(word => lower.includes(word))
    if (isSafety) {
      setSafetyTriggered(true)
      const safetyMsg = lang === 'हिंदी'
        ? "मुझे यह सुनकर दुख हुआ। कृपया किसी भरोसेमंद वयस्क से बात करें। मैं यहाँ आपका इंतजार करूँगा。"
        : lang === 'తెలుగు' ? "నేను వింటున్నాను. దయచేసి మీ పెద్దలతో మాట్లాడండి. నేను ఇక్కడే ఉంటాను."
        : "I'm here for you Aarav. It's really important to talk to a parent or trusted adult when you feel scared or unsafe. I will wait here."
      
      setConversationHistory(prev => [
        ...prev,
        { sender: 'student', text: text },
        { sender: 'prima', text: safetyMsg }
      ])
      setSpeakerState('prima_speaking')
      speakVoice(safetyMsg)
      setTimeout(() => setSpeakerState('idle'), 4000)
      return
    }

    let responseText = ""
    let nextStudentState = { ...student }

    if (selectedTopic === 'Fractions') {
      if (lower.includes('3/8') || lower.includes('denominator') && (lower.includes('add') || lower.includes('plus'))) {
        responseText = lang === 'हिंदी'
          ? "आपने हर (denominator) को भी जोड़ दिया! लेकिन हर तो स्लाइस का आकार दर्शाता है। नीचे केक चित्र पर आकार बदलें!"
          : lang === 'తెలుగు' ? "మీరు హారాలను కూడా కలిపారు! కానీ హారం కేవలం స్లైస్ పరిమాణాన్ని చూపుతుంది. కింద కేక్ కత్తిరింపులో చూడండి!"
          : "Ah! You added denominators too. Denominator represents partition size. Look at the cake visualizer below!"
        nextStudentState.misconception = "M001: Denominator Addition Error"
        nextStudentState.intervention = "Pizza Counter-example"
        nextStudentState.mood = "Hesitant / Unsure"
        nextStudentState.moodBadge = "🟡"
        nextStudentState.confidence = 35
      } else if (lower.includes('3/4') || lower.includes('three fourths')) {
        responseText = lang === 'हिंदी'
          ? "बहुत बढ़िया! लेकिन हर 4 ही क्यों रहा और 8 नहीं हुआ?"
          : lang === 'తెలుగు' ? "అద్భుతం! కానీ హారం 8 అవ్వకుండా 4 గానే ఎందుకు ఉందో చెప్పగలరా?"
          : "Spot on! But why does the denominator stay 4 instead of becoming 8?"
        nextStudentState.misconception = "None"
        nextStudentState.status = "VERIFICATION"
        nextStudentState.mastery.Fractions = 80
        nextStudentState.mood = "Confident & Happy"
        nextStudentState.moodBadge = "🟢"
        nextStudentState.confidence = 90
      } else {
        responseText = "Interesting! Let's slice the cake below to verify."
      }
    } else {
      // Decimals topic Socratic loop
      if (lower.includes('0.15') || lower.includes('fifteen')) {
        responseText = lang === 'हिंदी'
          ? "दिलचस्प! क्या 15 सौवां भाग 4 दहाई भाग से बड़ा है? नीचे प्लेस वैल्यू ग्रिड पर शेडिंग की तुलना करें!"
          : lang === 'తెలుగు' ? "ఆసక్తికరం! 15 వందల వంతు అనేది 4 పదుల వంతు కంటే పెద్దదా? కింద గ్రిడ్ షేడింగ్ చూడండి!"
          : "Interesting! Is 15 hundredths larger than 4 tenths? Compare the shading grids below!"
        nextStudentState.misconception = "M002: Longer Decimal is Larger"
        nextStudentState.intervention = "Place Value Shading Grid"
        nextStudentState.mood = "Hesitant / Unsure"
        nextStudentState.moodBadge = "🟡"
        nextStudentState.confidence = 40
      } else if (lower.includes('0.4') || lower.includes('four tenths') || lower.includes('point four')) {
        responseText = lang === 'हिंदी'
          ? "शानदार! हाँ, 0.4 वास्तव में 40 सौवें हिस्से के बराबर है। क्या 0.3 बड़ा होगा या 0.08?"
          : lang === 'తెలుగు' ? "భేష్! అవును, 0.4 అంటే 40 వందల వంతు. మరి 0.3 పెద్దదా లేదా 0.08 పెద్దదా?"
          : "Excellent! Yes, 0.4 is 40 hundredths. Would 0.3 still be larger than 0.08? Why?"
        nextStudentState.misconception = "None"
        nextStudentState.status = "VERIFICATION"
        nextStudentState.mastery.Decimals = 70
        nextStudentState.mood = "Confident & Happy"
        nextStudentState.moodBadge = "🟢"
        nextStudentState.confidence = 95
      } else {
        responseText = "Let's think: how many tenths are in 0.4? Look at the grid below!"
      }
    }

    setConversationHistory(prev => [
      ...prev,
      { sender: 'student', text: text },
      { sender: 'prima', text: responseText }
    ])
    setStudent(nextStudentState)
    setCustomText('')
    setSpeakerState('prima_speaking')
    speakVoice(responseText)
    setTimeout(() => setSpeakerState('idle'), 4000)
  }

  // Walkthrough trigger for Student A / B
  const startWalkthrough = (mode, step) => {
    setActiveStep(step)
    setSafetyTriggered(false)
    let sText = ""
    let pText = ""
    let nextStudentState = { ...student }

    if (mode === 'student_a') {
      if (selectedTopic === 'Fractions') {
        if (step === 1) {
          pText = greetText[lang]
          setConversationHistory([{ sender: 'prima', text: pText }])
          nextStudentState.status = "UNKNOWN"
          nextStudentState.confidence = 50
        } else if (step === 2) {
          sText = "I think 2/4 + 1/4 = 3/8 because 2+1=3 and 4+4=8."
          pText = "No stress Aarav! But did the size of the slices change when we combined them? Let's check the cake visualizer below."
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.misconception = "M001: Denominator Addition Error"
          nextStudentState.intervention = "Pizza Counter-example"
          nextStudentState.mood = "Hesitant / Unsure"
          nextStudentState.moodBadge = "🟡"
          nextStudentState.confidence = 35
          setCakeSlices(4)
        } else if (step === 3) {
          sText = "Oh! Dividing into 8 slices makes them smaller! The size stays 4."
          pText = "Perfect! So what is the actual sum of 2 slices of size 4 and 1 slice of size 4?"
          setConversationHistory([
            { sender: 'student', text: "Combining slices doesn't change their size..." },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.misconception = "None"
          nextStudentState.status = "VERIFICATION"
          nextStudentState.confidence = 70
        } else if (step === 4) {
          sText = "It is 3/4!"
          pText = "Wonderful! Mastery Verified Aarav! Excellent reasoning."
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.status = "VERIFIED_MASTERED"
          nextStudentState.mastery.Fractions = 90
          nextStudentState.confidence = 95
        }
      } else {
        // Decimals student A
        if (step === 1) {
          pText = greetDecimalsText[lang]
          setConversationHistory([{ sender: 'prima', text: pText }])
          nextStudentState.status = "UNKNOWN"
          nextStudentState.confidence = 55
        } else if (step === 2) {
          sText = "0.15 is bigger because 15 is bigger than 4."
          pText = "Good try Aarav! But look at the grids below. 0.4 represents 4 tenths (40 blocks shaded) while 0.15 is only 15 blocks. See the difference?"
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.misconception = "M002: Longer Decimal is Larger"
          nextStudentState.intervention = "Place Value Shading Grid"
          nextStudentState.mood = "Hesitant / Unsure"
          nextStudentState.moodBadge = "🟡"
          nextStudentState.confidence = 40
        } else if (step === 3) {
          sText = "Oh, I see! 0.4 is actually 40 blocks out of 100! So 0.4 is larger."
          pText = "Perfect! Let's verify: is 0.3 still bigger than 0.08? Why?"
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.misconception = "None"
          nextStudentState.status = "VERIFICATION"
          nextStudentState.confidence = 75
        } else if (step === 4) {
          sText = "Yes, because 0.3 is 30 hundredths and 0.08 is only 8 hundredths!"
          pText = "Sensational! Mastery verified."
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.status = "VERIFIED_MASTERED"
          nextStudentState.mastery.Decimals = 85
          nextStudentState.confidence = 95
        }
      }
    } else {
      // Student B: Confident Walkthrough
      if (selectedTopic === 'Fractions') {
        if (step === 1) {
          pText = greetText[lang]
          setConversationHistory([{ sender: 'prima', text: pText }])
          nextStudentState.status = "UNKNOWN"
        } else if (step === 2) {
          sText = "It is 3/4 because the denominator represents the whole count of slices, which does not change."
          pText = "Fantastic Aarav! Would 1/2 still be bigger than 1/10? Why?"
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.status = "VERIFICATION"
          nextStudentState.mastery.Fractions = 80
          nextStudentState.confidence = 95
        } else if (step === 3) {
          sText = "Yes, because splitting into 2 parts gives much larger pieces than splitting into 10 parts!"
          pText = "Exceptional reasoning Aarav! Mastery verified. Advancing to algebra."
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.status = "VERIFIED_MASTERED"
          nextStudentState.mastery.Fractions = 95
          nextStudentState.nextDifficulty = "Class 8 Algebraic Fractions"
        }
      } else {
        // Decimals student B
        if (step === 1) {
          pText = greetDecimalsText[lang]
          setConversationHistory([{ sender: 'prima', text: pText }])
        } else if (step === 2) {
          sText = "0.4 is bigger because 4 tenths is equal to 40 hundredths, which is larger than 15 hundredths."
          pText = "Exactly! Let's verify: is 0.3 bigger than 0.08? Why?"
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.status = "VERIFICATION"
          nextStudentState.mastery.Decimals = 75
          nextStudentState.confidence = 98
        } else if (step === 3) {
          sText = "Yes, 0.3 is 30 hundredths and 0.08 is only 8 hundredths."
          pText = "Perfect explanation Aarav! Mastery verified. Advancing to negative powers."
          setConversationHistory([
            { sender: 'student', text: sText },
            { sender: 'prima', text: pText }
          ])
          nextStudentState.status = "VERIFIED_MASTERED"
          nextStudentState.mastery.Decimals = 95
        }
      }
    }

    setStudent(nextStudentState)
    setSpeakerState('prima_speaking')
    speakVoice(pText)
    setTimeout(() => setSpeakerState('idle'), 3500)
  }

  // Toggle cake slices for fractions
  const toggleCake = (idx) => {
    const updated = [...eatenSlices]
    updated[idx] = !updated[idx]
    setEatenSlices(updated)
  }

  // Draw Audio wave monitor
  const renderWave = () => {
    const heights = [4, 12, 18, 28, 32, 24, 18, 10, 4, 12, 20, 26, 30, 18, 12, 6]
    const color = (speakerState === 'student_speaking' || speakerState === 'listening') ? 'bg-[#E07A5F]' : 'bg-[#81B29A]'
    const isAnimating = speakerState !== 'idle'

    return (
      <div className="flex items-center justify-center gap-1.5 h-14 w-full">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            animate={isAnimating ? { height: [4, h * 1.5, 4] } : { height: 6 }}
            transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.03 }}
            className={`w-2 rounded-full ${color}`}
            style={{ height: '6px' }}
          />
        ))}
      </div>
    )
  }

  // Get active secondary school topics list
  const getTopicsForClass = (cls) => {
    if (cls === 'Class 3' || cls === 'Class 4' || cls === 'Class 5') {
      return [
        { id: 'Fractions', label: '🍕 Fractions & Parts' },
        { id: 'Decimals', label: '🔢 Decimals Place Value' },
        { id: 'Multiplication', label: '✖️ Multiplication Groups' }
      ]
    }
    if (cls === 'Class 6') {
      return [
        { id: 'Fractions', label: '🍕 Fractions Simplification' },
        { id: 'Decimals', label: '🔢 Decimal Operations' },
        { id: 'Ratios', label: '⚖️ Ratios & Proportions' }
      ]
    }
    if (cls === 'Class 7') {
      return [
        { id: 'Algebra_Basics', label: '📐 Algebra Basics' },
        { id: 'Percentages', label: '📊 Percentages' }
      ]
    }
    if (cls === 'Class 8') {
      return [
        { id: 'Linear_Equations', label: '📝 Linear Equations' },
        { id: 'Squares_Roots', label: '🧮 Squares & Square Roots' }
      ]
    }
    if (cls === 'Class 9') {
      return [
        { id: 'Linear_Equations', label: '📝 Linear Equations' },
        { id: 'Geometry', label: '📐 Geometry Proofs' }
      ]
    }
    if (cls === 'Class 10') {
      return [
        { id: 'Quadratic_Basics', label: '📝 Quadratic Equations' },
        { id: 'Trigonometry', label: '📐 Trigonometry Basics' }
      ]
    }
    if (cls === 'Class 11' || cls === 'Class 12') {
      return [
        { id: 'Advanced_Algebra', label: '📐 Advanced Algebra' },
        { id: 'Calculus', label: '📈 Calculus Limits' },
        { id: 'Probability', label: '🎲 Probability Theory' }
      ]
    }
    return []
  }

  // Reset conversation history on topic change
  useEffect(() => {
    setConversationHistory([])
    setActiveStep(0)
    setSafetyTriggered(false)
  }, [selectedTopic])

  // If the Socratic teaching session is active, render full screen tutoring session
  if (isTeachingSessionActive) {
    return (
      <ImmersiveTeachingSession 
        selectedClass={selectedClass}
        selectedSubject={selectedSubject}
        selectedTopic={selectedTopic}
        lang={lang}
        exitSession={() => {
          setIsTeachingSessionActive(false);
          setAppTab('classroom');
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] flex flex-col md:flex-row border-2 border-[#1E293B] rounded-3xl m-3 overflow-hidden shadow-[8px_8px_0px_0px_rgba(30,41,59,1)]">
      
      {/* 1. LEFT SIDEBAR */}
      <aside className="w-full md:w-64 bg-[#E8E0D5] border-b-2 md:border-b-0 md:border-r-2 border-[#1E293B] p-6 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={exitApp}>
            <div className="w-9 h-9 rounded-xl bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
              ⭐
            </div>
            <span className="font-black text-xl font-display text-[#1E293B]">PRIMA</span>
          </div>

          {/* Child Profile Card */}
          <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 mb-6 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
            <div className="flex items-center gap-3">
              <span className="text-3xl">👦</span>
              <div>
                <h4 className="font-black text-sm text-[#1E293B]">Aarav Sharma</h4>
                <p className="text-[10px] font-black uppercase text-[#1E293B]/50">{selectedClass} · Math</p>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <nav className="space-y-3">
            {[
              { id: 'classroom', label: '🏫 My Classroom' },
              { id: 'progress', label: '📊 Progress & Gaps' },
              { id: 'session', label: '🎙️ Socratic Session' },
              { id: 'safety', label: '🛡️ Child Safety' },
              { id: 'parents', label: '👨‍👩‍👧 Parents View' },
              { id: 'teachers', label: '👩‍🏫 Teachers Portal' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setAppTab(tab.id);
                  if (tab.id === 'session') {
                    setIsTeachingSessionActive(true);
                  } else {
                    setIsTeachingSessionActive(false);
                  }
                }}
                className={`w-full text-left py-3 px-4 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                  appTab === tab.id
                    ? 'bg-[#1E293B] text-white border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]'
                    : 'bg-white text-[#1E293B] border-[#1E293B]/30 hover:bg-[#FAF8F5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Exit Button */}
        <button
          onClick={exitApp}
          className="mt-6 w-full py-3.5 px-4 bg-[#E07A5F] text-white border-2 border-[#1E293B] rounded-xl text-xs font-black shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <LogOut size={14} /> Exit Dashboard
        </button>
      </aside>

      {/* 2. RIGHT PANEL CONTENT AREA */}
      <main className="flex-grow flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="bg-white border-b-2 border-[#1E293B] px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black font-display text-[#1E293B]">
              {lang === 'हिंदी' ? 'नमस्ते आरव! 👋' : lang === 'తెలుగు' ? 'నమస్తే ఆరవ్! 👋' : 'Welcome back, Aarav! 👋'}
            </h2>
            <p className="text-xs text-[#1E293B]/50 font-bold">Your adaptive learning assistant is ready.</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Lang Switcher */}
            <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-full border-2 border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
              {['English', 'हिंदी', 'తెలుగు'].map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-black cursor-pointer border-0 transition-all ${
                    lang === l ? 'bg-[#1E293B] text-white' : 'text-[#1E293B] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Main Scrolling Body */}
        <div className="flex-grow p-6 sm:p-8 bg-[#FAF8F5] overflow-y-auto">
          <AnimatePresence mode="wait">
            
            {/* TABS 1: CLASSROOM */}
            {appTab === 'classroom' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Grade selection grid */}
                <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                  <h3 className="font-black text-base text-[#1E293B] mb-4">Choose Your Learning Level</h3>
                  
                  <div className="grid gap-6 md:grid-cols-3">
                    {/* Early learning */}
                    <div className="bg-[#FAF8F5] border-2 border-dashed border-[#1E293B]/20 rounded-2xl p-4">
                      <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-2">🌱 Early Learning</span>
                      <div className="flex gap-2">
                        {['LKG', 'UKG'].map(cls => (
                          <button
                            key={cls}
                            onClick={() => setSelectedClass(cls)}
                            className={`flex-1 py-2 rounded-xl text-xs font-black border-2 cursor-pointer ${
                              selectedClass === cls ? 'bg-[#F2CC8F] border-[#1E293B]' : 'bg-white border-[#1E293B]/10 hover:bg-[#FAF8F5]'
                            }`}
                          >
                            {cls}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Primary school */}
                    <div className="bg-[#FAF8F5] border-2 border-dashed border-[#1E293B]/20 rounded-2xl p-4">
                      <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-2">📘 Primary School</span>
                      <div className="grid grid-cols-3 gap-2">
                        {['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'].map(cls => (
                          <button
                            key={cls}
                            onClick={() => setSelectedClass(cls)}
                            className={`py-2 rounded-xl text-xs font-black border-2 cursor-pointer ${
                              selectedClass === cls ? 'bg-[#81B29A] border-[#1E293B] text-white' : 'bg-white border-[#1E293B]/10 hover:bg-[#FAF8F5]'
                            }`}
                          >
                            {cls.replace('Class ', '')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Secondary school */}
                    <div className="bg-[#FAF8F5] border-2 border-dashed border-[#1E293B]/20 rounded-2xl p-4">
                      <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block mb-2">📚 Secondary School</span>
                      <div className="grid grid-cols-4 gap-2">
                        {['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(cls => (
                          <button
                            key={cls}
                            onClick={() => setSelectedClass(cls)}
                            className={`py-2 rounded-xl text-[10px] font-black border-2 cursor-pointer ${
                              selectedClass === cls ? 'bg-[#F2CC8F] border-[#1E293B]' : 'bg-white border-[#1E293B]/10 hover:bg-[#FAF8F5]'
                            }`}
                          >
                            {cls.replace('Class ', '')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subject & Topic Selectors */}
                {(selectedClass !== 'LKG' && selectedClass !== 'UKG' && selectedClass !== 'Class 1' && selectedClass !== 'Class 2') ? (
                  <div className="grid md:grid-cols-2 gap-8">
                    
                    {/* Subject Card */}
                    <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                      <h4 className="font-black text-sm text-[#1E293B] mb-4">Choose Subject</h4>
                      <div className="space-y-3">
                        {['Mathematics', 'English', 'EVS'].map(sub => (
                          <button
                            key={sub}
                            onClick={() => setSelectedSubject(sub)}
                            className={`w-full py-3 px-4 rounded-xl text-xs font-black border-2 flex items-center justify-between cursor-pointer ${
                              selectedSubject === sub ? 'bg-[#81B29A] text-white border-[#1E293B]' : 'bg-white text-[#1E293B] border-[#1E293B]/20'
                            }`}
                          >
                            <span>{sub === 'Mathematics' ? '📐 Mathematics' : sub === 'English' ? '📖 English Language' : '🌍 Environmental Studies'}</span>
                            {sub === 'Mathematics' ? (
                              <span className="bg-white text-[#81B29A] text-[9px] px-2 py-0.5 rounded-full font-black border">Active</span>
                            ) : (
                              <span className="text-[#1E293B]/40 text-[9px]">Coming Soon</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Topic Card */}
                    <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                      <h4 className="font-black text-sm text-[#1E293B] mb-4">Choose Topic</h4>
                      {selectedSubject === 'Mathematics' ? (
                        <div className="space-y-3">
                          {getTopicsForClass(selectedClass).map(top => (
                            <button
                              key={top.id}
                              onClick={() => {
                                setSelectedTopic(top.id)
                                setIsTeachingSessionActive(true)
                              }}
                              className={`w-full py-3 px-4 rounded-xl text-xs font-black border-2 flex items-center justify-between cursor-pointer bg-white border-[#1E293B]/20 hover:bg-[#FAF8F5] hover:border-[#1E293B]`}
                            >
                              <span>{top.label}</span>
                              <span className="bg-[#81B29A] text-white text-[9px] px-2.5 py-0.5 rounded-full font-black">Interactive</span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-[#1E293B]/50 font-bold text-xs">
                          Please select Mathematics to access interactive curriculum modules!
                        </div>
                      )}
                    </div>

                  </div>
                ) : (
                  // Other Classes (LKG - Class 2) Placeholder Card
                  <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-8 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] text-center">
                    <span className="text-5xl block mb-4">👶</span>
                    <h3 className="text-lg font-black text-[#1E293B] mb-2">{selectedClass} Early Learning</h3>
                    <p className="text-xs text-[#1E293B]/60 max-w-md mx-auto mb-6">
                      PRIMA Early Learning curriculum uses spoken tales and stories. Click below to try our Class 5 Fractions & Decimals AI Mentor Demo Session!
                    </p>
                    <TactileButton 
                      color="sage" 
                      onClick={() => {
                        setSelectedClass('Class 5');
                        setSelectedSubject('Mathematics');
                        setSelectedTopic('Fractions');
                        setIsTeachingSessionActive(true);
                      }}
                      className="text-[#1E293B]"
                    >
                      🚀 Try Fractions Socratic Session
                    </TactileButton>
                  </div>
                )}
              </motion.div>
            )}

            {/* TABS 2: PROGRESS & MISCONCEPTION DAG */}
            {appTab === 'progress' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Fractions Card */}
                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-xs font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1">🍕 Fractions</span>
                    <div className="text-2xl font-black text-[#1E293B] mb-2">{student.mastery.Fractions}% Mastery</div>
                    <div className="bg-[#FAF8F5] border border-[#1E293B]/20 rounded-full h-3 overflow-hidden p-0.5">
                      <div className="h-full bg-[#81B29A] rounded-full" style={{ width: `${student.mastery.Fractions}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#E07A5F] block mt-2">Active focus: Comparing Denominators</span>
                  </div>

                  {/* Decimals Card */}
                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-xs font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1">🔢 Decimals Place Value</span>
                    <div className="text-2xl font-black text-[#1E293B] mb-2">{student.mastery.Decimals}% Mastery</div>
                    <div className="bg-[#FAF8F5] border border-[#1E293B]/20 rounded-full h-3 overflow-hidden p-0.5">
                      <div className="h-full bg-[#F2CC8F] rounded-full" style={{ width: `${student.mastery.Decimals}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#81B29A] block mt-2">Active focus: Place value representation</span>
                  </div>

                  {/* Multiplication Card */}
                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-xs font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1">✖️ Multiplication</span>
                    <div className="text-2xl font-black text-[#1E293B] mb-2">{student.mastery.Multiplication}% Mastery</div>
                    <div className="bg-[#FAF8F5] border border-[#1E293B]/20 rounded-full h-3 overflow-hidden p-0.5">
                      <div className="h-full bg-[#81B29A] rounded-full" style={{ width: `${student.mastery.Multiplication}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#1E293B]/40 block mt-2">Status: Verified Mastered</span>
                  </div>
                </div>

                {/* Misconception DAG Graph Visual representation */}
                <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                  <h3 className="font-black text-base text-[#1E293B] mb-4">Pedagogical Misconception Graph (DAG)</h3>
                  <p className="text-xs text-[#1E293B]/60 mb-6">
                    PRIMA maps the student's conceptual masteries and triggers diagnostic checks. Tapping a node displays prerequisites and active intervention rules.
                  </p>

                  {/* Visual tree SVG */}
                  <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-6 overflow-x-auto">
                    <div className="min-w-[600px] relative">
                      <svg viewBox="0 0 500 120" className="w-full h-28">
                        {/* Connecting Lines */}
                        <line x1="60" y1="60" x2="160" y2="60" stroke="#1E293B" strokeWidth="2.5" />
                        <line x1="160" y1="60" x2="280" y2="60" stroke="#1E293B" strokeWidth="2.5" />
                        <line x1="280" y1="60" x2="400" y2="60" stroke="#1E293B" strokeWidth="2.5" strokeDasharray="4" />

                        {/* Node 1: Whole & Parts */}
                        <circle cx="60" cy="60" r="22" fill="#81B29A" stroke="#1E293B" strokeWidth="2.5" />
                        <text x="60" y="64" fontSize="10" fontWeight="900" fill="#1E293B" textAnchor="middle">🍕 Basics</text>
                        
                        {/* Node 2: Denominator Size */}
                        <circle cx="160" cy="60" r="22" fill="#81B29A" stroke="#1E293B" strokeWidth="2.5" />
                        <text x="160" y="64" fontSize="9" fontWeight="900" fill="#1E293B" textAnchor="middle">1/x Size</text>

                        {/* Node 3: Comparing Fractions */}
                        <circle cx="280" cy="60" r="22" fill="#F2CC8F" stroke="#1E293B" strokeWidth="2.5" />
                        <text x="280" y="64" fontSize="9" fontWeight="900" fill="#1E293B" textAnchor="middle">Compare</text>

                        {/* Node 4: Fraction Addition */}
                        <circle cx="400" cy="60" r="22" fill="#E8E0D5" stroke="#1E293B" strokeWidth="2.5" />
                        <text x="400" y="64" fontSize="9" fontWeight="900" fill="#1E293B" textAnchor="middle">Addition</text>
                      </svg>

                      {/* Node Labels */}
                      <div className="absolute top-20 left-0 w-full flex justify-between px-2 text-[10px] font-black text-[#1E293B]">
                        <span className="w-24 text-center">1. Whole & Parts<br/>🟢 Mastered</span>
                        <span className="w-24 text-center">2. Denominator Size<br/>🟢 Mastered</span>
                        <span className="w-24 text-center">3. Comparison<br/>🟡 Active Diagnostic</span>
                        <span className="w-24 text-center">4. Addition<br/>🔒 Locked</span>
                      </div>
                    </div>
                  </div>

                  {/* Misconception details */}
                  <div className="mt-8 bg-[#E07A5F]/10 border-2 border-dashed border-[#E07A5F] rounded-2xl p-5">
                    <span className="text-xs font-black uppercase text-[#E07A5F] block mb-2">Active Misconception Investigated (M001)</span>
                    <div className="grid md:grid-cols-2 gap-4 text-xs font-semibold text-[#1E293B]">
                      <div>
                        <p className="mb-1"><span className="font-black">Pattern:</span> Larger denominator = Larger fraction (e.g. 1/4 &gt; 1/2 because 4 &gt; 2)</p>
                        <p className="mb-1"><span className="font-black">Prerequisite:</span> Equal size partitioning understanding</p>
                      </div>
                      <div>
                        <p className="mb-1"><span className="font-black">Remediation:</span> Pizza slicing counter-example analogy</p>
                        <p className="mb-1"><span className="font-black">Status:</span> Socratic probe loop active</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TABS 3: 1-ON-1 VOICE MENTOR SESSION */}
            {appTab === 'session' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                
                {/* Topic selector bar */}
                <div className="flex gap-4 justify-center bg-white p-2 rounded-2xl border-2 border-[#1E293B] shadow-sm max-w-md mx-auto">
                  <button
                    onClick={() => setSelectedTopic('Fractions')}
                    className={`flex-1 py-2 rounded-xl text-xs font-black cursor-pointer border transition-all ${
                      selectedTopic === 'Fractions' ? 'bg-[#81B29A] text-white border-[#1E293B]' : 'bg-[#FAF8F5] text-[#1E293B]/70 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    🍕 Fractions Demo
                  </button>
                  <button
                    onClick={() => setSelectedTopic('Decimals')}
                    className={`flex-1 py-2 rounded-xl text-xs font-black cursor-pointer border transition-all ${
                      selectedTopic === 'Decimals' ? 'bg-[#81B29A] text-white border-[#1E293B]' : 'bg-[#FAF8F5] text-[#1E293B]/70 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    🔢 Decimals Demo
                  </button>
                </div>

                {/* Dual Student Walkthrough Controller */}
                <div className="bg-[#F2CC8F]/30 border-2 border-[#1E293B] rounded-3xl p-5 text-center max-w-xl mx-auto shadow-sm">
                  <span className="text-[10px] font-black uppercase text-[#1E293B]/60 tracking-wider block mb-2">
                    Deterministic Walkthrough Controller (For Judges)
                  </span>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="w-full flex justify-center gap-2 mb-2 border-b border-[#1E293B]/10 pb-2">
                      <span className="text-xs font-bold text-[#E07A5F]">👦 Student A: Struggler</span>
                      {[1, 2, 3, 4].map(step => (
                        <button
                          key={step}
                          onClick={() => startWalkthrough('student_a', step)}
                          className={`w-7 h-7 rounded-full text-xs font-black border transition-all cursor-pointer ${
                            activeStep === step ? 'bg-[#E07A5F] text-white border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]' : 'bg-white border-[#1E293B]/20 hover:bg-[#FAF8F5]'
                          }`}
                        >
                          {step}
                        </button>
                      ))}
                    </div>

                    <div className="w-full flex justify-center gap-2">
                      <span className="text-xs font-bold text-[#81B29A]">👧 Student B: Confident</span>
                      {[1, 2, 3].map(step => (
                        <button
                          key={step}
                          onClick={() => startWalkthrough('student_b', step)}
                          className={`w-7 h-7 rounded-full text-xs font-black border transition-all cursor-pointer ${
                            activeStep === step ? 'bg-[#81B29A] text-white border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]' : 'bg-white border-[#1E293B]/20 hover:bg-[#FAF8F5]'
                          }`}
                        >
                          {step}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live AI Mentor Session Window */}
                <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* LEFT: Mascot, Wave, Controls */}
                  <div className="lg:col-span-4 bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex flex-col justify-between">
                    
                    {/* Mascot */}
                    <div className="text-center py-4">
                      <motion.div
                        animate={{ y: [-5, 5, -5] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-20 h-20 rounded-full bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center text-4xl mx-auto shadow-[3px_3px_0px_0px_rgba(30,41,59,1)]"
                      >
                        ⭐
                      </motion.div>
                      <h4 className="font-black text-base text-[#1E293B] mt-3">PRIMA Star</h4>
                      <span className="text-[9px] font-black uppercase text-[#1E293B]/40 block mt-0.5">Classes 3–5 Math Tutor</span>
                    </div>

                    {/* Waveform monitor */}
                    <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-2xl p-4 my-4 text-center">
                      <span className="text-[9px] font-black uppercase text-[#1E293B]/30 block mb-2">Vocal Monitor</span>
                      {renderWave()}
                      <span className="text-[10px] font-black text-[#1E293B]/60 block mt-2">
                        {speakerState === 'student_speaking' ? '👧 Student Speaking...' : speakerState === 'prima_speaking' ? '🔊 PRIMA Speaking...' : speakerState === 'listening' ? '🎙️ Listening...' : speakerState === 'thinking' ? '🤔 Thinking...' : '💤 Idle'}
                      </span>
                    </div>

                    {/* Microphone trigger */}
                    <div className="text-center">
                      <button
                        onClick={triggerVoiceInput}
                        className={`w-14 h-14 rounded-full border-2 border-[#1E293B] flex items-center justify-center mx-auto shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] transition-all cursor-pointer ${
                          speakerState === 'listening' ? 'bg-[#E07A5F] text-white animate-pulse' : 'bg-[#F2CC8F] text-[#1E293B]'
                        }`}
                      >
                        <Mic size={20} />
                      </button>
                      <span className="text-[10px] font-black text-[#1E293B] block mt-2">Click to speak to PRIMA</span>
                    </div>

                  </div>

                  {/* RIGHT: Telemetry Dashboard & Chats */}
                  <div className="lg:col-span-8 flex flex-col gap-6">
                    
                    {/* Live telemetry */}
                    <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                      <span className="text-xs font-black uppercase text-[#1E293B]/40 block mb-3">📊 AI Telemetry Dashboard</span>
                      
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <span className="text-[9px] font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1">Detected Mood</span>
                          <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#1E293B]/20 rounded-xl px-3 py-1.5 font-black text-xs text-[#1E293B] w-full">
                            <span>{student.moodBadge}</span>
                            <span>{student.mood}</span>
                          </div>
                        </div>

                        <div>
                          <span className="text-[9px] font-black text-[#1E293B]/40 uppercase tracking-wider block mb-1">Vocal Confidence</span>
                          <div className="flex items-center gap-2">
                            <div className="flex-grow bg-[#FAF8F5] border border-[#1E293B]/20 rounded-full h-3 overflow-hidden">
                              <div className="h-full bg-[#81B29A] rounded-full" style={{ width: `${student.confidence}%` }} />
                            </div>
                            <span className="text-xs font-black">{student.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Socratic chat log */}
                    <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex-grow flex flex-col justify-between min-h-[260px]">
                      
                      <div className="space-y-4 mb-4">
                        <span className="text-[10px] font-black uppercase text-[#1E293B]/40 block">Dialogue History</span>
                        
                        {conversationHistory.length === 0 && (
                          <div className="flex items-start gap-3 flex-row-reverse">
                            <div className="w-8 h-8 rounded-xl bg-[#1E293B] text-white border-2 border-[#1E293B] flex items-center justify-center font-bold text-xs flex-shrink-0">
                              ⭐
                            </div>
                            <div className="bg-[#81B29A]/15 border-2 border-[#81B29A] rounded-2xl rounded-tr-none px-4 py-2.5 max-w-md">
                              <span className="text-[8px] font-black text-[#81B29A] uppercase block mb-0.5">PRIMA Mentor</span>
                              <p className="font-bold text-xs text-[#1E293B]">
                                {selectedTopic === 'Fractions' ? greetText[lang] : greetDecimalsText[lang]}
                              </p>
                            </div>
                          </div>
                        )}

                        {conversationHistory.map((chat, idx) => (
                          <div key={idx} className={`flex items-start gap-3 ${chat.sender === 'prima' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-xl border-2 border-[#1E293B] flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                              chat.sender === 'prima' ? 'bg-[#1E293B] text-white' : 'bg-[#F2CC8F] text-[#1E293B]'
                            }`}>
                              {chat.sender === 'prima' ? '⭐' : '👦'}
                            </div>
                            <div className={`border-2 border-[#1E293B] rounded-2xl px-4 py-2.5 max-w-md ${
                              chat.sender === 'prima' ? 'bg-[#81B29A]/15 border-[#81B29A] rounded-tr-none' : 'bg-[#FAF8F5] rounded-tl-none'
                            }`}>
                              <span className={`text-[8px] font-black uppercase block mb-0.5 ${chat.sender === 'prima' ? 'text-[#81B29A]' : 'text-[#1E293B]/40'}`}>
                                {chat.sender === 'prima' ? 'PRIMA Mentor' : 'Student'}
                              </span>
                              <p className="font-bold text-xs text-[#1E293B]">{chat.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Controls helper */}
                      <div className="border-t border-[#1E293B]/10 pt-4 space-y-4">
                        <div className="flex flex-wrap gap-2 justify-center">
                          {selectedTopic === 'Fractions' ? (
                            <>
                              <button
                                onClick={() => processInput("I think 2/4 + 1/4 = 3/8 because we add denominators!")}
                                className="bg-white border-2 border-[#1E293B] px-3 py-1.5 rounded-xl text-[9px] font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                              >
                                🍕 Say denominator error (3/8)
                              </button>
                              <button
                                onClick={() => processInput("The answer is 3/4")}
                                className="bg-white border-2 border-[#1E293B] px-3 py-1.5 rounded-xl text-[9px] font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                              >
                                🍕 Say correct answer (3/4)
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => processInput("0.15 is bigger because 15 is larger than 4")}
                                className="bg-white border-2 border-[#1E293B] px-3 py-1.5 rounded-xl text-[9px] font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                              >
                                🔢 Say longer decimal error (0.15)
                              </button>
                              <button
                                onClick={() => processInput("0.4 is larger because it equals 40 hundredths")}
                                className="bg-white border-2 border-[#1E293B] px-3 py-1.5 rounded-xl text-[9px] font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                              >
                                🔢 Say correct decimal answer (0.4)
                              </button>
                            </>
                          )}
                          <button
                            onClick={triggerPredefinedSafety}
                            className="bg-[#E07A5F]/15 border-2 border-[#E07A5F] text-[#E07A5F] px-3 py-1.5 rounded-xl text-[9px] font-black shadow-[2px_2px_0px_0px_rgba(224,122,95,1)] hover:-translate-y-[1px] cursor-pointer"
                          >
                            ⚠️ Simulate Child Distress
                          </button>
                        </div>

                        {/* Text inputs */}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={customText}
                            onChange={(e) => setCustomText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && processInput(customText)}
                            placeholder="Type response to PRIMA here... (e.g. 3/8 or 0.15)"
                            className="flex-grow border-2 border-[#1E293B] rounded-xl px-4 py-2 text-xs font-semibold bg-[#FAF8F5]"
                          />
                          <button
                            onClick={() => processInput(customText)}
                            className="bg-[#1E293B] text-white border-2 border-[#1E293B] px-4 py-2 rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] hover:-translate-y-[1px] cursor-pointer"
                          >
                            Send
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Socratic Visual Intervention Area */}
                {selectedTopic === 'Fractions' ? (
                  // Fraction slice aid
                  <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                    <h4 className="font-black text-sm text-[#1E293B] mb-2">🎨 Socratic Intervention: Cake Slicing Aid</h4>
                    <p className="text-xs text-[#1E293B]/60 mb-4">
                      Tap cake parts below to eat them. See how dividing a whole cake into more pieces makes each slice smaller!
                    </p>

                    <div className="flex gap-2 mb-4 justify-center">
                      {[2, 4, 8].map(slices => (
                        <button
                          key={slices}
                          onClick={() => { setCakeSlices(slices); setEatenSlices(new Array(slices).fill(false)); }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 cursor-pointer transition-all ${
                            cakeSlices === slices ? 'bg-[#F2CC8F] border-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]' : 'bg-white border-[#1E293B]/10 hover:bg-[#FAF8F5]'
                          }`}
                        >
                          {slices} Slices
                        </button>
                      ))}
                    </div>

                    <div className="w-36 h-36 mx-auto relative mb-4">
                      <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-md">
                        <circle cx="50" cy="50" r="45" fill="#E8D1B5" stroke="#1E293B" strokeWidth="2.5" />
                        {Array.from({ length: cakeSlices }).map((_, idx) => {
                          const angle = 360 / cakeSlices
                          const startAngle = idx * angle
                          const endAngle = (idx + 1) * angle
                          const rad = Math.PI / 180
                          const x1 = 50 + 42 * Math.cos(startAngle * rad)
                          const y1 = 50 + 42 * Math.sin(startAngle * rad)
                          const x2 = 50 + 42 * Math.cos(endAngle * rad)
                          const y2 = 50 + 42 * Math.sin(endAngle * rad)
                          
                          const d = `M 50 50 L ${x1} ${y1} A 42 42 0 0 1 ${x2} ${y2} Z`
                          const isEaten = eatenSlices[idx]

                          return (
                            <path
                              key={idx}
                              d={d}
                              fill={isEaten ? '#FAF8F5' : '#E07A5F'}
                              stroke="#1E293B"
                              strokeWidth="1.5"
                              onClick={() => toggleCake(idx)}
                              className="hover:opacity-95 transition-all cursor-pointer"
                            />
                          )
                        })}
                        <circle cx="50" cy="50" r="4" fill="#1E293B" />
                      </svg>
                    </div>

                    <div className="text-center font-black text-xs text-[#1E293B]">
                      Eaten Parts: {eatenSlices.filter(Boolean).length} / {cakeSlices} ({(eatenSlices.filter(Boolean).length / cakeSlices).toFixed(2)} eaten)
                    </div>
                  </div>
                ) : (
                  // Place value grid comparator decimals
                  <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                    <h4 className="font-black text-sm text-[#1E293B] mb-2">🎨 Socratic Intervention: Place Value Grid Comparator</h4>
                    <p className="text-xs text-[#1E293B]/60 mb-4">
                      PRIMA shades hundredths blocks. Compare why 0.4 (40 hundredths) covers more area than 0.15 (15 hundredths)!
                    </p>

                    <DecimalPlaceValueGrid value1={decimalsValue1} value2={decimalsValue2} />
                  </div>
                )}

              </motion.div>
            )}

            {/* TABS 4: CHILD SAFETY */}
            {appTab === 'safety' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white border-2 border-[#1E293B] rounded-3xl p-8 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] space-y-6"
              >
                <div className="flex items-center gap-3 border-b-2 border-[#1E293B]/10 pb-4">
                  <span className="text-4xl">🛡️</span>
                  <div>
                    <h3 className="font-black text-xl text-[#1E293B] font-display">PRIMA Child Safety & Distress Protocol</h3>
                    <p className="text-xs text-[#1E293B]/50 font-bold">Built to protect and guide children gently.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 text-xs font-semibold leading-relaxed text-[#1E293B]/80">
                  <div className="space-y-4">
                    <h4 className="font-black text-sm text-[#1E293B] border-b pb-1">Zero-judgment Safeguards</h4>
                    <p>PRIMA is designed specifically for pediatric instruction. Conversations are strictly limited to mathematical/curriculum contents. The AI engine runs locally under deterministic boundaries to block inappropriate outputs.</p>
                    <h4 className="font-black text-sm text-[#1E293B] border-b pb-1">Distress Red Flags</h4>
                    <p>If the student enters distress indicator phrases (like *hurt*, *scared*, *sad*, *abuse*, or *danger*), PRIMA halts normal mathematics modules immediately, addresses the child supportively, and guides them to speak with a trusted adult.</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-black text-sm text-[#1E293B] border-b pb-1">Simulate Safety Check</h4>
                    <p>To demonstrate the distress protocol to the hackathon judges, click the simulation button below to trigger the red flag state instantly.</p>
                    <button
                      onClick={() => {
                        setAppTab('session');
                        triggerPredefinedSafety();
                      }}
                      className="w-full py-3 px-4 bg-[#E07A5F] text-white border-2 border-[#1E293B] rounded-xl text-xs font-black shadow-[3px_3px_0px_0px_rgba(30,41,59,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      ⚠️ Trigger Distress Simulation
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TABS 5: PARENTS VIEW */}
            {appTab === 'parents' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Stats row */}
                <div className="grid md:grid-cols-4 gap-6 text-center">
                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-2xl block">⏱️</span>
                    <h4 className="font-black text-xs text-[#1E293B]/40 uppercase block mt-1">Study Time</h4>
                    <span className="text-xl font-black text-[#1E293B]">42 Minutes Today</span>
                  </div>

                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-2xl block">🧩</span>
                    <h4 className="font-black text-xs text-[#1E293B]/40 uppercase block mt-1">Loops Triggered</h4>
                    <span className="text-xl font-black text-[#1E293B]">2 Conceptual Gaps</span>
                  </div>

                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-2xl block">🟢</span>
                    <h4 className="font-black text-xs text-[#1E293B]/40 uppercase block mt-1">Resolved Gaps</h4>
                    <span className="text-xl font-black text-[#1E293B]">M001 (Fractions)</span>
                  </div>

                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                    <span className="text-2xl block">🎓</span>
                    <h4 className="font-black text-xs text-[#1E293B]/40 uppercase block mt-1">Next Topic</h4>
                    <span className="text-xl font-black text-[#1E293B]">Decimal Place Value</span>
                  </div>
                </div>

                {/* Feedback Report card */}
                <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)]">
                  <h3 className="font-black text-base text-[#1E293B] mb-4">Parent Feedback Report & Recommendations</h3>
                  
                  <div className="space-y-4 text-xs font-semibold leading-relaxed text-[#1E293B]/80">
                    <div className="bg-[#FAF8F5] border border-[#1E293B]/10 rounded-xl p-4">
                      <h4 className="font-black text-[#1E293B] mb-1">Aarav's Learning Log</h4>
                      <p>During the fraction addition module, Aarav was caught adding denominators (`2/4 + 1/4 = 3/8`). PRIMA immediately slowed down, triggered a Socratic cake-sharing analogy, and verified that Aarav now understands that the denominator represents size/quantity division. His understanding is now provisional.</p>
                    </div>

                    <div className="bg-[#FAF8F5] border border-[#1E293B]/10 rounded-xl p-4">
                      <h4 className="font-black text-[#1E293B] mb-1">Parent Recommendation</h4>
                      <p>We recommend reinforcing paper-folding exercises at home: fold a strip of paper into 4 pieces and another into 8 pieces to show Aarav that 8 pieces are smaller than 4 pieces physically.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TABS 6: TEACHERS PORTAL */}
            {appTab === 'teachers' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white border-2 border-[#1E293B] rounded-3xl p-8 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] space-y-6"
              >
                <div className="flex items-center gap-3 border-b-2 border-[#1E293B]/10 pb-4">
                  <span className="text-4xl">👩‍🏫</span>
                  <div>
                    <h3 className="font-black text-xl text-[#1E293B] font-display">PRIMA Teacher Integration Dashboard</h3>
                    <p className="text-xs text-[#1E293B]/50 font-bold">Class analytics, conceptual diagnostic history, and sync tools.</p>
                  </div>
                </div>

                <div className="space-y-4 text-xs font-semibold text-[#1E293B]/80">
                  <div className="bg-[#FAF8F5] border border-[#1E293B]/10 rounded-xl p-4">
                    <span className="font-black text-[#1E293B] block mb-1">Class Diagnostic Log: Student Aarav Sharma</span>
                    <div className="grid sm:grid-cols-2 gap-4 mt-2">
                      <div>
                        <p><span className="font-black">Active Skill:</span> Class 5 Mathematics - Fractions</p>
                        <p><span className="font-black">Diagnostics Status:</span> 3 Socratic loops resolved successfully</p>
                      </div>
                      <div>
                        <p><span className="font-black">Misconception Flagged:</span> M001 (Denominator Addition error) - resolved</p>
                        <p><span className="font-black">Provisional Mastery:</span> 72%</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FAF8F5] border border-[#1E293B]/10 rounded-xl p-4">
                    <h4 className="font-black text-[#1E293B] mb-2">Teacher Recommendations & Syncing</h4>
                    <p className="leading-relaxed">
                      Teachers can sync school homework syllabus direct to PRIMA. Aarav Sharma is currently struggling with placing unlike fraction denominators. We suggest aligning future classroom tests with pictorial models to strengthen his understanding.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>

    </div>
  )
}

/* ═══════════════════════════════════════════════
   6. FOOTER & CTA
═══════════════════════════════════════════════ */
function Footer({ enterApp }) {
  return (
    <footer className="bg-[#FAF8F5] pt-20 pb-10 px-4 sm:px-8 border-t-2 border-[#1E293B]">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="bg-[#81B29A] border-2 border-[#1E293B] rounded-3xl p-8 sm:p-12 shadow-[8px_8px_0px_0px_rgba(30,41,59,1)]">
          <span className="text-5xl inline-block mb-4">🌟</span>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-[#1E293B] mb-4">
            Ready to meet your child's new favourite tutor?
          </h2>
          <p className="text-base sm:text-lg text-[#1E293B]/80 font-medium mb-8 max-w-xl mx-auto">
            Experience the warmth of PRIMA. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TactileButton color="dark" size="lg" onClick={() => enterApp && enterApp('sprouts')}>
              🌱 Start K-5 Journey →
            </TactileButton>
            <TactileButton color="mustard" size="lg" onClick={() => enterApp && enterApp('bridge')}>
              🌉 Start Class 6-12 Journey →
            </TactileButton>
          </div>
        </div>
      </div>

      {/* Footer Navigation Links */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t-2 border-[#1E293B]/10 text-xs font-bold text-[#1E293B]/60">
        <div className="flex items-center gap-2">
          <span className="text-base">⭐</span>
          <span className="font-black text-sm text-[#1E293B]">PRIMA AI</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-[#1E293B] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#1E293B] transition-colors">Safety Standards</a>
          <a href="#" className="hover:text-[#1E293B] transition-colors">Parents Guide</a>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════
   5. TACTILE FEATURE GRID & STAT COUNTERS
═══════════════════════════════════════════════ */
function FeatureGridAndStats() {
  const features = [
    {
      icon: BookOpen,
      color: C.mustard,
      title: "Zero-Test Diagnostics",
      desc: "Finds a child's true level through stories, voice, and interactive games—never formal exams or intimidating marksheets."
    },
    {
      icon: MessageCircle,
      color: C.terracotta,
      title: "Socratic Verification Loop",
      desc: "Asks friendly 'Why' questions to catch lucky guesses and build real conceptual comprehension step-by-step."
    },
    {
      icon: Volume2,
      color: C.sky,
      title: "Bilingual Native Voice",
      desc: "Speaks and listens fluently in native regional languages (Hindi, Telugu, English) to eliminate language intimidation."
    },
    {
      icon: Shield,
      color: C.sage,
      title: "Safety & Adult Escalation",
      desc: "Built to encourage, handle emotional distress safely, and point toward trusted adults whenever specialized support is needed."
    }
  ]

  const stats = [
    { num: "3", label: "Languages", sub: "English • हिंदी • తెలుగు" },
    { num: "K-12", label: "Grade Range", sub: "Primary to High School" },
    { num: "0", label: "Scary Tests", sub: "100% Play & Discovery" },
    { num: "∞", label: "Patience", sub: "Zero Frustration" }
  ]

  return (
    <section className="py-20 px-4 sm:px-8 border-t-2 border-[#1E293B] bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#1E293B] bg-[#F2CC8F] font-display text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] mb-4">
            <Star size={14} /> Core Pillars
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-[#1E293B]">
            Engineered for Gentle Mastery
          </h2>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feat, idx) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="h-full"
              >
                <div className="bg-[#FAF8F5] border-2 border-[#1E293B] rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] h-full flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
                  <div>
                    <div
                      className="w-12 h-12 rounded-2xl border-2 border-[#1E293B] flex items-center justify-center mb-5 shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]"
                      style={{ backgroundColor: feat.color }}
                    >
                      <Icon size={22} color="#1E293B" />
                    </div>
                    <h3 className="text-lg font-black font-display text-[#1E293B] mb-3">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#1E293B]/70 leading-relaxed font-medium">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stat Counters */}
        <div className="bg-[#1E293B] rounded-3xl p-8 border-2 border-[#1E293B] shadow-[6px_6px_0px_0px_rgba(224,122,95,1)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((st) => (
              <div key={st.label} className="p-2">
                <div className="text-4xl sm:text-5xl font-black font-display text-[#F2CC8F] mb-1">
                  {st.num}
                </div>
                <div className="text-sm font-black text-white uppercase tracking-wider mb-1">
                  {st.label}
                </div>
                <div className="text-xs text-white/60 font-medium">
                  {st.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   MAIN APP EXPORT
═══════════════════════════════════════════════ */
export default function App() {
  const [activeLang, setActiveLang] = useState('English')
  const [activeMode, setActiveMode] = useState('sprouts')
  const [view, setView] = useState('landing') // 'landing' | 'app'
  const [appTab, setAppTab] = useState('classroom') // 'classroom' | 'progress' | 'session' | 'parents' | 'teachers' | 'safety'
  const [selectedClass, setSelectedClass] = useState('Class 5')
  const [selectedSubject, setSelectedSubject] = useState('Mathematics')
  const [selectedTopic, setSelectedTopic] = useState('Fractions')

  const enterApp = (mode, tab = 'classroom', cls = 'Class 5', sub = 'Mathematics', top = 'Fractions') => {
    if (mode) setActiveMode(mode)
    setAppTab(tab)
    setSelectedClass(cls)
    setSelectedSubject(sub)
    setSelectedTopic(top)
    setView('app')
    window.scrollTo(0, 0)
  }

  if (view === 'app') {
    return (
      <AppDashboard 
        lang={activeLang}
        setLang={setActiveLang}
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        appTab={appTab}
        setAppTab={setAppTab}
        selectedClass={selectedClass}
        setSelectedClass={setSelectedClass}
        selectedSubject={selectedSubject}
        setSelectedSubject={setSelectedSubject}
        selectedTopic={selectedTopic}
        setSelectedTopic={setSelectedTopic}
        exitApp={() => setView('landing')}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] selection:bg-[#F2CC8F]">
      <Navbar 
        activeLang={activeLang} 
        setActiveLang={setActiveLang} 
        activeMode={activeMode} 
        setActiveMode={setActiveMode} 
        enterApp={enterApp}
      />
      <Hero 
        lang={activeLang} 
        setActiveMode={setActiveMode} 
        enterApp={enterApp}
      />
      <DualStoryContrast />
      <LiveDemoWidget 
        lang={activeLang} 
        activeMode={activeMode} 
        setActiveMode={setActiveMode}
        enterApp={enterApp}
      />
      <FeatureGridAndStats />
      <Footer 
        enterApp={enterApp}
      />
    </div>
  )
}
