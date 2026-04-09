'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, RefreshCw, Home, Sparkles, Paintbrush, Footprints, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSajuStore } from '@/hooks/useSajuStore';
import { getSajuResult } from '@/lib/saju';
import { LoadingState } from '@/components/LoadingState';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Interpretation {
  summary: string;
  fortune_score: number;
  analysis: string;
  lucky_items: {
    color: string;
    item: string;
    action: string;
  };
  advice: string;
}

export default function ResultPage() {
  const router = useRouter();
  const { data, reset } = useSajuStore();
  const [report, setReport] = useState<Interpretation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (!data.year || !data.month || !data.day) {
      router.push('/onboarding');
      return;
    }

    const fetchReport = async () => {
      try {
        const sajuRes = getSajuResult(data);
        if (!sajuRes) throw new Error('사주 계산 오류');

        const response = await fetch('/api/saju', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sajuText: sajuRes.toString }),
        });

        if (!response.ok) throw new Error('AI 연동 오류');

        const result = await response.json();
        setReport(result);
      } catch (err) {
        setError('리포트를 불러오는 중 문제가 발생했습니다. Ollama가 실행 중인지 확인해 주세요.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [data, router]);

  // 점수 카운트업 효과
  useEffect(() => {
    if (!loading && report?.fortune_score) {
      const duration = 1500;
      const start = 0;
      const end = report.fortune_score;
      const stepTime = Math.abs(Math.floor(duration / end));
      
      let current = start;
      const timer = setInterval(() => {
        current += 1;
        setDisplayScore(current);
        if (current >= end) clearInterval(timer);
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [loading, report?.fortune_score]);

  if (loading) return <LoadingState />;

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-8 text-center bg-white">
        <h2 className="text-xl font-serif mb-6 text-[#222222]">{error}</h2>
        <button 
          onClick={() => window.location.reload()}
          className="museum-card px-8 py-3 text-sm font-light tracking-widest uppercase hover:bg-black hover:text-white"
        >
          다시 시도하기
        </button>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 1.02, 0.73, 1] as any }
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] pb-24 selection:bg-black selection:text-white">
      {/* 상단 헤더: 미술관 갤러리 캡션 느낌 */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eeeeee]/60 bg-white/70 p-5 backdrop-blur-xl">
        <Link href="/" className="p-1 hover:opacity-50 transition-opacity">
          <Home className="h-4 w-4 text-[#222222]" />
        </Link>
        <span className="text-[10px] font-medium tracking-[0.4em] text-[#888888] uppercase">
          Exhibit No. 2026-04
        </span>
        <button onClick={() => alert('공유 기능은 준비 중입니다.')} className="p-1 hover:opacity-50 transition-opacity">
          <Share2 className="h-4 w-4 text-[#222222]" />
        </button>
      </header>

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-6 pt-16 max-w-lg mx-auto"
      >
        {/* 섹션 1: 헤드라인 (작품 명제 느낌) */}
        <motion.section variants={itemVariants} className="mb-20 text-center">
          <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#aaaaaa] font-medium">Daily Commentary</div>
          <h1 className="text-3xl font-serif italic text-[#111111] leading-[1.3] mb-8 px-4">
            {report?.summary}
          </h1>
          <div className="inline-flex flex-col items-center">
             <div className="text-5xl font-serif text-[#111111] mb-2">{displayScore}</div>
             <div className="h-px w-8 bg-[#eeeeee] mb-2" />
             <div className="text-[10px] uppercase tracking-[0.2em] text-[#888888]">Fortune Index</div>
          </div>
        </motion.section>

        {/* 섹션 2: 상세 분석 (작품 해설 텍스트 느낌) */}
        <motion.section variants={itemVariants} className="mb-16">
          <div className="museum-card p-10 relative overflow-hidden">
            {/* 장식적 요소 */}
            <div className="absolute top-0 left-0 w-1 h-full bg-[#111111]" />
            
            <h2 className="mb-8 text-[11px] font-medium uppercase tracking-[0.2em] text-[#aaaaaa] flex items-center gap-2">
               Curator's Note <ChevronRight className="w-3 h-3" />
            </h2>
            <p className="whitespace-pre-wrap text-[15px] font-light leading-[1.8] text-[#444444] tracking-tight-ish">
              {report?.analysis}
            </p>
          </div>
        </motion.section>

        {/* 섹션 3: 행운의 요소 (오브제 큐레이션 느낌) */}
        <motion.section variants={itemVariants} className="mb-16">
          <h2 className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#aaaaaa] text-center">Curated Elements</h2>
          <div className="grid grid-cols-3 gap-3">
             <LuckyItemCard 
                icon={<Paintbrush strokeWidth={1} className="w-5 h-5" />} 
                label="Color" 
                value={report?.lucky_items.color || ''} 
             />
             <LuckyItemCard 
                icon={<Sparkles strokeWidth={1} className="w-5 h-5" />} 
                label="Item" 
                value={report?.lucky_items.item || ''} 
             />
             <LuckyItemCard 
                icon={<Footprints strokeWidth={1} className="w-5 h-5" />} 
                label="Action" 
                value={report?.lucky_items.action || ''} 
             />
          </div>
        </motion.section>

        {/* 섹션 4: 작가의 조언 (방명록 한 줄 느낌) */}
        <motion.section variants={itemVariants} className="mb-20">
          <div className="text-center italic font-serif text-[#777777] text-lg px-8 leading-relaxed relative py-12">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 text-4xl text-[#eeeeee] non-italic font-serif">"</span>
            {report?.advice}
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-4xl text-[#eeeeee] non-italic font-serif leading-none">"</span>
          </div>
        </motion.section>

        {/* 하단 버튼 */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <button 
            onClick={() => { reset(); router.push('/onboarding'); }}
            className="group flex w-full items-center justify-center gap-3 bg-[#111111] py-5 text-[11px] font-medium tracking-[0.3em] uppercase text-white transition-all hover:bg-black active:scale-[0.98]"
          >
            <RefreshCw className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 duration-700" />
            New Analysis
          </button>
          <button 
             onClick={() => router.push('/')}
             className="flex w-full items-center justify-center gap-3 border border-[#eeeeee] py-5 text-[11px] font-medium tracking-[0.3em] uppercase text-[#888888] transition-all hover:bg-[#fafafa]"
          >
             Back to Main
          </button>
        </motion.div>
      </motion.main>
    </div>
  );
}

function LuckyItemCard({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="museum-card flex flex-col items-center justify-center p-5 text-center bg-white group hover:border-[#222222] duration-300">
      <div className="mb-3 text-[#aaaaaa] group-hover:text-[#222222] transition-colors">{icon}</div>
      <span className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#cccccc]">{label}</span>
      <span className="text-[12px] font-light text-[#444444] break-keep">{value}</span>
    </div>
  );
}
