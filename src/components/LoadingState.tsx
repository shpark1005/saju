'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_TEXTS = [
  "당신이 태어난 날의 하늘을 분석하는 중...",
  "우주의 기운과 궤적을 맞추고 있습니다.",
  "2030 직장인의 매일을 위한 조언을 정리 중...",
  "거의 다 되었습니다. 당신만의 리포트가 완성 중입니다."
];

export function LoadingState() {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % LOADING_TEXTS.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center p-8">
      {/* 중앙 애니메이션: 수묵화 번짐 느낌의 원형 애니메이션 */}
      <div className="relative mb-12 flex h-40 w-40 items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 rounded-full bg-[#f0f0f0]"
        />
        <motion.div
           animate={{
            rotate: 360
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="h-24 w-24 border border-[#e0e0e0] opacity-50"
        />
        <div className="absolute italic text-[#aaaaaa] font-extralight text-[10px] tracking-[0.3em]">
            ANALYZING
        </div>
      </div>

      {/* 로딩 텍스트 */}
      <div className="h-8">
        <AnimatePresence mode="wait">
          <motion.p
            key={textIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-center text-sm font-light text-[#888888] tracking-tight"
          >
            {LOADING_TEXTS[textIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
