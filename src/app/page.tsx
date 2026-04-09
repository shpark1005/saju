'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-between p-8 pt-24">
      {/* 상단 텍스트 영역 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center space-y-4 text-center"
      >
        <span className="text-sm font-light tracking-[0.2em] text-[#888888]">
          PRIVATE HOROSCOPE
        </span>
        <h1 className="text-3xl font-normal leading-snug tracking-tight text-[#222222] sm:text-4xl">
          당신의 오늘 하루는 <br />
          어떤 색깔인가요?
        </h1>
        <p className="max-w-[280px] pt-4 text-sm font-light leading-relaxed text-[#666666]">
          불확실한 하루를 가장 든든하게 시작하는 <br />
          2030 직장인 전용 맞춤 사주 가이드
        </p>
      </motion.div>

      {/* 중앙 아트 이미지 영역: 생성된 아트워크 적용 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
        className="relative h-72 w-full max-w-[280px] overflow-hidden museum-card flex items-center justify-center p-4 bg-white"
      >
        <img 
          src="/images/main_artwork.png" 
          alt="Art of Destiny" 
          className="h-full w-full object-contain"
        />
      </motion.div>

      {/* 하단 버튼 영역 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="w-full pb-12"
      >
        <Link
          href="/onboarding"
          className="group flex w-full items-center justify-between bg-[#222222] px-8 py-5 text-white transition-all hover:bg-black active:scale-[0.98]"
        >
          <span className="text-lg font-light tracking-wide">나만의 운세 그리기</span>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </div>
  );
}
