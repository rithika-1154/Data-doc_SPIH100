import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, Volume2, Shield, ArrowRight,
  CheckCircle, MessageCircle, Mic, BookOpen,
  Zap, Heart, ChevronRight, Play, Star,
  Award, AlertCircle, Sparkle
} from 'lucide-react'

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
    heroBadge: "Adaptive AI Tutor · Class K–10",
    headlinePart1: "The 1-on-1 AI Tutor That",
    headlineHighlight: "Adapts To Every Child.",
    subtitle: "A patient, bilingual companion for Class K-10. Meets your child exactly where they are—building real understanding through voice, regional languages, and visual play.",
    btnK5: "Start K-5 Journey →",
    btnK10: "Start Class 6-10 Journey →",
    voiceBadge: "Voice Active (Hindi/Telugu/EN)",
    studentASpeech: "I think the answer is 2/4!",
    primaAResponse: "Nice try! But why did you pick 2 slices instead of 3?",
    studentBSpeech: "Because there are 4 slices in total and we picked 2 equal parts!",
    primaBResponse: "Bravo! 🎉 You truly understand equal parts!",
  },
  'हिंदी': {
    heroBadge: "अनुकूली एआई शिक्षक · कक्षा K–10",
    headlinePart1: "1-ऑन-1 AI ट्यूटर जो",
    headlineHighlight: "हर बच्चे के अनुसार ढलता है।",
    subtitle: "कक्षा K-10 के लिए एक धैर्यवान, द्विभाषी साथी। आपके बच्चे को ठीक वहीं मिलता है जहाँ वे हैं—वॉइस, क्षेत्रीय भाषाओं और विजुअल प्ले द्वारा सच्ची समझ।",
    btnK5: "K-5 यात्रा शुरू करें →",
    btnK10: "कक्षा 6-10 यात्रा शुरू करें →",
    voiceBadge: "वॉयस एक्टिव (हिंदी/तेलगु/अंग्रेजी)",
    studentASpeech: "मुझे लगता है उत्तर 2/4 है!",
    primaAResponse: "अच्छा प्रयास! लेकिन आपने 3 के बजाय 2 टुकड़े क्यों चुने?",
    studentBSpeech: "क्योंकि कुल 4 स्लाइस हैं और हमने 2 बराबर भाग लिए!",
    primaBResponse: "शाबाश! 🎉 आप वास्तव में बराबर भागों को समझते हैं!",
  },
  'తెలుగు': {
    heroBadge: "అనుకూల AI ట్యూటర్ · క్లాస్ K–10",
    headlinePart1: "1-ఆన్-1 AI ట్యూటర్",
    headlineHighlight: "ప్రతి పిల్లవాడికి అనుగుణంగా మారుతుంది.",
    subtitle: "క్లాస్ K-10 కోసం ఒక ఓపికైన, ద్విభాషా సహచరుడు. మీ పిల్లలను సరిగ్గా వారు ఎక్కడ ఉన్నారో అక్కడ కలుస్తుంది—వాయిస్, ప్రాంతీయ భాషలు మరియు దృశ్య ఆట ద్వారా నిజమైన అవగాహన.",
    btnK5: "K-5 ప్రయాణం ప్రారంభించండి →",
    btnK10: "క్లాస్ 6-10 ప్రయాణం ప్రారంభించండి →",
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
function Navbar({ activeLang, setActiveLang }) {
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
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          <div className="w-10 h-10 rounded-2xl bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
            <span className="text-xl bounce-star inline-block">⭐</span>
          </div>
          <span className="font-black text-2xl font-display tracking-tight text-[#1E293B]">
            PRIMA
          </span>
        </div>

        {/* Language Switcher Pill */}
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

        {/* CTA Button */}
        <div className="hidden sm:block">
          <TactileButton color="terracotta" size="sm" onClick={() => {
            const el = document.getElementById('demo-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            <Play size={14} fill="currentColor" /> Launch Demo
          </TactileButton>
        </div>
      </div>
    </motion.nav>
  )
}

/* ═══════════════════════════════════════════════
   2. HERO SECTION (HIGH IMPACT AGENCY DESIGN)
═══════════════════════════════════════════════ */
function Hero({ lang }) {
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
              <span className="inline-block px-3 py-1 mt-1 rounded-2xl bg-[#F2CC8F]/40 border-2 border-[#1E293B] text-[#1E293B]">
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
                🎙️ Native Voice in Hindi, Telugu & English
              </div>
              <div className="px-3.5 py-1.5 rounded-xl border-2 border-[#1E293B] bg-white text-xs font-black text-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                🧩 Zero-Test Diagnostic Play
              </div>
              <div className="px-3.5 py-1.5 rounded-xl border-2 border-[#1E293B] bg-white text-xs font-black text-[#1E293B] shadow-[2px_2px_0px_0px_rgba(30,41,59,1)]">
                🛡️ Child-Safe & Encouragement-First
              </div>
            </div>

            {/* Paired CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Button 1: Sage Green #81B29A */}
              <TactileButton color="sage" size="lg" className="w-full sm:w-auto text-[#1E293B]">
                {t.btnK5}
              </TactileButton>

              {/* Button 2: Pastel Yellow #F2CC8F */}
              <TactileButton color="mustard" size="lg" className="w-full sm:w-auto text-[#1E293B]">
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
              <div className="bg-white border-2 border-[#1E293B] rounded-3xl p-4 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] w-48">
                <div className="text-[10px] font-black uppercase text-[#1E293B]/50 tracking-wider mb-1">
                  Tactile Math
                </div>
                <div className="text-2xl font-black font-display text-center text-[#1E293B]">
                  1/2 = 🍕 / 🍕
                </div>
                <div className="mt-2 text-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-[#A8DADC] border border-[#1E293B]">
                    Visual Fractions
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Voice Active */}
            <motion.div
              animate={{ y: [12, -12, 12], rotate: [3, -3, 3] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-8 left-4 sm:left-6 z-30"
            >
              <div className="bg-white border-2 border-[#1E293B] rounded-3xl px-4 py-3 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] flex items-center gap-3 w-56">
                <div className="w-9 h-9 rounded-xl bg-[#A8DADC] border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0">
                  <Volume2 size={18} color="#1E293B" />
                </div>
                <div>
                  <div className="text-xs font-black font-display text-[#1E293B]">
                    {t.voiceBadge}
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
              <div className="bg-[#F2CC8F] border-2 border-[#1E293B] rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] text-center w-40">
                <div className="text-5xl mb-1 filter drop-shadow-sm">
                  ⭐
                </div>
                <div className="text-sm font-black font-display text-[#1E293B]">
                  PRIMA Star
                </div>
                <div className="text-[11px] font-bold text-[#1E293B]/70">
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
                  Compounding Gaps & Test Anxiety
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
                    <h4 className="font-black text-sm text-[#1E293B]">1 Teacher vs 40+ Students</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">One-size-fits-all pace. No room for individual questions or real-time diagnostic catching.</p>
                  </div>
                </div>

                <div className="bg-white/80 border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/20 border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    😔
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Quiet Confusion & Fear</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Child falls behind silently, fearing humiliation or bad marks if they ask for help.</p>
                  </div>
                </div>

                <div className="bg-white/80 border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/20 border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    🏠
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Helpless Parents at Home</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Language barriers or lack of modern curriculum training leave parents stressed during homework.</p>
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
                    <h4 className="font-black text-sm text-[#1E293B]">Patient 1-on-1 AI Companion</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Never gets tired, never judges wrong answers, and celebrates every small milestone.</p>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#A8DADC] border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    🍕
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Interactive Pizza Slicing Canvas</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Abstract math becomes tangible play. Kids drag slices and visualize fractions directly.</p>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-4 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#E07A5F]/20 border-2 border-[#1E293B] flex items-center justify-center flex-shrink-0 text-xl">
                    🎙️
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-[#1E293B]">Native Voice (Hindi, Telugu, English)</h4>
                    <p className="text-xs text-[#1E293B]/70 mt-1">Children explain concepts in their mother tongue naturally, unlocking deep comprehension.</p>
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
function LiveDemoWidget({ lang }) {
  const [tab, setTab] = useState('A')
  const [selectedSlices, setSelectedSlices] = useState([true, true, false, false])
  const t = DICT[lang] || DICT.English;

  const toggleSlice = (idx) => {
    const updated = [...selectedSlices]
    updated[idx] = !updated[idx]
    setSelectedSlices(updated)
  }

  const sliceCount = selectedSlices.filter(Boolean).length

  return (
    <section id="demo-section" className="py-20 px-4 sm:px-8 dot-bg">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[#1E293B] bg-[#A8DADC] font-display text-xs font-black shadow-[2px_2px_0px_0px_rgba(30,41,59,1)] mb-4">
            <Sparkles size={14} /> Interactive Live Simulation
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-[#1E293B]">
            See PRIMA in Action
          </h2>
          <p className="text-base text-[#1E293B]/70 font-medium mt-2">
            Select a student journey below to observe real-time Socratic feedback loops.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-white border-2 border-[#1E293B] rounded-2xl shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] gap-2">
            <button
              onClick={() => setTab('A')}
              className={`px-5 py-2.5 rounded-xl font-black font-display text-xs sm:text-sm cursor-pointer transition-all border-2 border-transparent ${
                tab === 'A'
                  ? 'bg-[#E07A5F] text-white border-[#1E293B] shadow-sm'
                  : 'text-[#1E293B] hover:bg-[#FAF8F5]'
              }`}
            >
              🎲 Student A: The Guessing Trap
            </button>
            <button
              onClick={() => setTab('B')}
              className={`px-5 py-2.5 rounded-xl font-black font-display text-xs sm:text-sm cursor-pointer transition-all border-2 border-transparent ${
                tab === 'B'
                  ? 'bg-[#81B29A] text-[#1E293B] border-[#1E293B] shadow-sm'
                  : 'text-[#1E293B] hover:bg-[#FAF8F5]'
              }`}
            >
              🚀 Student B: Mastery Journey
            </button>
          </div>
        </div>

        {/* Main Demo Window */}
        <div className="bg-white border-2 border-[#1E293B] rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(30,41,59,1)]">
          
          {/* Top Window Bar */}
          <div className="bg-[#1E293B] px-6 py-3 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#E07A5F]" />
              <div className="w-3 h-3 rounded-full bg-[#F2CC8F]" />
              <div className="w-3 h-3 rounded-full bg-[#81B29A]" />
              <span className="ml-2 text-xs font-mono font-bold text-white/70">
                PRIMA_Live_Session.v2
              </span>
            </div>
            <span className="text-xs font-black font-display bg-[#F2CC8F] text-[#1E293B] px-2.5 py-0.5 rounded-md">
              {tab === 'A' ? 'Socratic Mode Active' : 'Adaptive Acceleration'}
            </span>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 bg-[#FAF8F5]">
            <AnimatePresence mode="wait">
              {tab === 'A' ? (
                <motion.div
                  key="tabA"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Chat Stream A */}
                  <div className="space-y-4 mb-8">
                    {/* Student bubble */}
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#F2CC8F] border-2 border-[#1E293B] flex items-center justify-center font-bold text-sm flex-shrink-0">
                        👦
                      </div>
                      <div className="bg-white border-2 border-[#1E293B] rounded-2xl rounded-tl-none px-4 py-3 max-w-md shadow-sm">
                        <div className="text-xs font-bold text-[#1E293B]/50 mb-0.5">Student</div>
                        <div className="font-bold text-sm text-[#1E293B]">{t.studentASpeech}</div>
                      </div>
                    </div>

                    {/* PRIMA bubble */}
                    <div className="flex items-start gap-3 flex-row-reverse">
                      <div className="w-9 h-9 rounded-xl bg-[#E07A5F] text-white border-2 border-[#1E293B] flex items-center justify-center font-bold text-sm flex-shrink-0">
                        ⭐
                      </div>
                      <div className="bg-[#E07A5F] text-white border-2 border-[#1E293B] rounded-2xl rounded-tr-none px-4 py-3 max-w-md shadow-sm">
                        <div className="text-xs font-bold text-white/80 mb-0.5">PRIMA Tutor</div>
                        <div className="font-bold text-sm">{t.primaAResponse}</div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Pizza Slice Canvas */}
                  <div className="bg-white border-2 border-[#1E293B] rounded-2xl p-6 text-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2CC8F] border border-[#1E293B] text-xs font-black text-[#1E293B] mb-4">
                      <Sparkle size={12} /> Socratic Probe Triggered • Tap slices to test
                    </div>
                    
                    <p className="text-xs font-bold text-[#1E293B]/70 mb-4">
                      Selected Slices: <span className="text-[#E07A5F] text-sm font-black">{sliceCount}/4</span> ({sliceCount === 2 ? 'Equates to 2/4 = 1/2' : `${sliceCount}/4`})
                    </p>

                    {/* Interactive Pizza Graphic */}
                    <div className="relative w-44 h-44 mx-auto mb-4 cursor-pointer">
                      <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-md">
                        {/* Base crust */}
                        <circle cx="50" cy="50" r="46" fill="#F4A97C" stroke="#1E293B" strokeWidth="3" />
                        
                        {/* Slice 1 Top Right */}
                        <path
                          d="M50,50 L50,6 A44,44 0 0,1 94,50 Z"
                          fill={selectedSlices[0] ? '#E07A5F' : '#FAF8F5'}
                          stroke="#1E293B"
                          strokeWidth="2"
                          onClick={() => toggleSlice(0)}
                          className="hover:opacity-80 transition-opacity"
                        />
                        {/* Slice 2 Bottom Right */}
                        <path
                          d="M50,50 L94,50 A44,44 0 0,1 50,94 Z"
                          fill={selectedSlices[1] ? '#E07A5F' : '#FAF8F5'}
                          stroke="#1E293B"
                          strokeWidth="2"
                          onClick={() => toggleSlice(1)}
                          className="hover:opacity-80 transition-opacity"
                        />
                        {/* Slice 3 Bottom Left */}
                        <path
                          d="M50,50 L50,94 A44,44 0 0,1 6,50 Z"
                          fill={selectedSlices[2] ? '#E07A5F' : '#FAF8F5'}
                          stroke="#1E293B"
                          strokeWidth="2"
                          onClick={() => toggleSlice(2)}
                          className="hover:opacity-80 transition-opacity"
                        />
                        {/* Slice 4 Top Left */}
                        <path
                          d="M50,50 L6,50 A44,44 0 0,1 50,6 Z"
                          fill={selectedSlices[3] ? '#E07A5F' : '#FAF8F5'}
                          stroke="#1E293B"
                          strokeWidth="2"
                          onClick={() => toggleSlice(3)}
                          className="hover:opacity-80 transition-opacity"
                        />

                        {/* Pepperoni Details */}
                        <circle cx="65" cy="30" r="4" fill="#3D2314" pointerEvents="none" />
                        <circle cx="70" cy="70" r="4" fill="#3D2314" pointerEvents="none" />
                        <circle cx="30" cy="70" r="4" fill="#3D2314" pointerEvents="none" />
                        <circle cx="30" cy="30" r="4" fill="#3D2314" pointerEvents="none" />
                      </svg>
                    </div>

                    <div className="text-xs text-[#1E293B]/60 font-bold">
                      Click slices above to demonstrate how PRIMA breaks down lucky guesses into visual understanding.
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="tabB"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Chat Stream B */}
                  <div className="space-y-4 mb-8">
                    {/* Student bubble */}
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#81B29A] text-[#1E293B] border-2 border-[#1E293B] flex items-center justify-center font-bold text-sm flex-shrink-0">
                        👧
                      </div>
                      <div className="bg-white border-2 border-[#1E293B] rounded-2xl rounded-tl-none px-4 py-3 max-w-md shadow-sm">
                        <div className="text-xs font-bold text-[#1E293B]/50 mb-0.5">Student (Voice Response)</div>
                        <div className="font-bold text-sm text-[#1E293B]">{t.studentBSpeech}</div>
                      </div>
                    </div>

                    {/* PRIMA bubble */}
                    <div className="flex items-start gap-3 flex-row-reverse">
                      <div className="w-9 h-9 rounded-xl bg-[#81B29A] text-[#1E293B] border-2 border-[#1E293B] flex items-center justify-center font-bold text-sm flex-shrink-0">
                        ⭐
                      </div>
                      <div className="bg-[#81B29A] text-[#1E293B] border-2 border-[#1E293B] rounded-2xl rounded-tr-none px-4 py-3 max-w-md shadow-sm">
                        <div className="text-xs font-bold text-[#1E293B]/70 mb-0.5">PRIMA Tutor</div>
                        <div className="font-bold text-sm">{t.primaBResponse}</div>
                      </div>
                    </div>
                  </div>

                  {/* Status Banner */}
                  <div className="bg-[#81B29A]/20 border-2 border-[#1E293B] rounded-2xl p-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#81B29A] text-[#1E293B] border-2 border-[#1E293B] font-black text-xs mb-3">
                      <Award size={16} /> Concept Mastered • Advancing Node
                    </div>
                    <h4 className="text-lg font-black text-[#1E293B] mb-1">
                      Accelerating to Class 6 Fraction Ratios
                    </h4>
                    <p className="text-xs text-[#1E293B]/70 font-medium">
                      Because the student demonstrated conceptual reasoning rather than a lucky guess, PRIMA skips redundant practice and introduces higher-order challenges.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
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
    { num: "K-10", label: "Grade Range", sub: "Primary & Middle School" },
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
   6. FOOTER & CTA
═══════════════════════════════════════════════ */
function Footer() {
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
            <TactileButton color="dark" size="lg">
              🌱 Start K-5 Journey →
            </TactileButton>
            <TactileButton color="mustard" size="lg">
              🌉 Start Class 6-10 Journey →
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
   MAIN APP EXPORT
═══════════════════════════════════════════════ */
export default function App() {
  const [activeLang, setActiveLang] = useState('English')

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] selection:bg-[#F2CC8F]">
      <Navbar activeLang={activeLang} setActiveLang={setActiveLang} />
      <Hero lang={activeLang} />
      <DualStoryContrast />
      <LiveDemoWidget lang={activeLang} />
      <FeatureGridAndStats />
      <Footer />
    </div>
  )
}
