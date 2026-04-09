'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSajuStore } from '@/hooks/useSajuStore';
import { cn } from '@/lib/utils';

const STEPS = [
  { id: 'year', title: '언제 태어나셨나요?', label: '출생 연도' },
  { id: 'date', title: '생일을 알려주세요', label: '월과 일' },
  { id: 'time', title: '태어난 시간은요?', label: '출생 시간' },
  { id: 'gender', title: '마지막으로 성별은?', label: '성별' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const { data, setField } = useSajuStore();
  const [mounted, setMounted] = useState(false);

  // 로컬스토리지 하이드레이션 문제 방지
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // 완료 시 로딩 화면 또는 결과 페이지로 이동 (Phase 3에서 구현)
      router.push('/loading');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white p-6">
      {/* 헤더: 뒤로가기 및 진행률 */}
      <header className="flex items-center justify-between py-4">
        <button onClick={prevStep} className="p-2 -ml-2 text-[#222222]">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex gap-1">
          {STEPS.map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "h-1 w-8 rounded-full transition-colors duration-500",
                idx <= currentStep ? "bg-[#222222]" : "bg-[#f0f0f0]"
              )}
            />
          ))}
        </div>
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="flex-1 pt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="flex flex-col space-y-8"
          >
            <div>
              <span className="text-xs font-medium tracking-widest text-[#888888] uppercase">
                Step {currentStep + 1}
              </span>
              <h2 className="mt-2 text-2xl font-normal text-[#222222]">
                {STEPS[currentStep].title}
              </h2>
            </div>

            {/* 단계별 입력 폼 */}
            <div className="py-8">
              {currentStep === 0 && (
                <StepYear value={data.year} onChange={(v) => setField('year', v)} />
              )}
              {currentStep === 1 && (
                <StepDate 
                   month={data.month} 
                   day={data.day} 
                   isLunar={data.isLunar}
                   onChange={(m, d, l) => {
                     setField('month', m);
                     setField('day', d);
                     setField('isLunar', l);
                   }} 
                />
              )}
              {currentStep === 2 && (
                <StepTime value={data.hour || ''} onChange={(v) => setField('hour', v)} />
              )}
              {currentStep === 3 && (
                <StepGender value={data.gender} onChange={(v) => setField('gender', v)} />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 하단 다음 버튼 */}
      <div className="pb-8">
        <button
          onClick={nextStep}
          disabled={!isStepValid(currentStep, data)}
          className={cn(
            "group flex w-full items-center justify-between px-8 py-5 transition-all active:scale-[0.98]",
            isStepValid(currentStep, data) 
              ? "bg-[#222222] text-white" 
              : "bg-[#f5f5f5] text-[#bbbbbb] cursor-not-allowed"
          )}
        >
          <span className="text-lg font-light tracking-wide">
            {currentStep === STEPS.length - 1 ? '리포트 그리기' : '다음으로'}
          </span>
          <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}

// 벨리데이션 체크 함수
function isStepValid(step: number, data: any) {
  if (step === 0) return data.year.length === 4;
  if (step === 1) return data.month && data.day;
  if (step === 2) return true; // 시간은 몰라도 됨
  if (step === 3) return data.gender !== '';
  return false;
}

// --- 하위 컴포넌트들 ---

function StepYear({ value, onChange }: { value: string, onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col space-y-4">
      <input
        type="number"
        placeholder="YYYY (예: 1995)"
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, 4))}
        className="w-full border-b border-[#dddddd] py-4 text-4xl font-light tracking-widest focus:border-[#222222] focus:outline-none"
        autoFocus
      />
      <p className="text-sm text-[#888888]">숫자 4자리만 입력해주세요.</p>
    </div>
  );
}

function StepDate({ month, day, isLunar, onChange }: { month: string, day: string, isLunar: boolean, onChange: (m: string, d: string, l: boolean) => void }) {
  return (
    <div className="flex flex-col space-y-8">
      <div className="flex gap-4">
        <input
          type="number"
          placeholder="MM"
          value={month}
          onChange={(e) => onChange(e.target.value.slice(0, 2), day, isLunar)}
          className="w-full border-b border-[#dddddd] py-2 text-3xl font-light focus:border-[#222222] focus:outline-none"
        />
        <input
          type="number"
          placeholder="DD"
          value={day}
          onChange={(e) => onChange(month, e.target.value.slice(0, 2), isLunar)}
          className="w-full border-b border-[#dddddd] py-2 text-3xl font-light focus:border-[#222222] focus:outline-none"
        />
      </div>
      <div className="flex gap-4">
        {['양력', '음력'].map((label) => (
          <button
            key={label}
            onClick={() => onChange(month, day, label === '음력')}
            className={cn(
              "flex-1 border py-3 text-sm transition-all",
              (label === '음력') === isLunar ? "border-[#222222] bg-[#222222] text-white" : "border-[#eeeeee] text-[#888888]"
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepTime({ value, onChange }: { value: string, onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col space-y-4">
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b border-[#dddddd] py-4 text-4xl font-light focus:border-[#222222] focus:outline-none"
      />
      <button 
        onClick={() => onChange('')}
        className={cn(
          "mt-4 text-left text-sm underline underline-offset-4",
          value === '' ? "text-[#222222] font-medium" : "text-[#888888]"
        )}
      >
        태어난 시간을 몰라요
      </button>
    </div>
  );
}

function StepGender({ value, onChange }: { value: string, onChange: (v: 'male' | 'female') => void }) {
  return (
    <div className="flex gap-4">
      {[
        { id: 'male', label: '남성' },
        { id: 'female', label: '여성' },
      ].map((g) => (
        <button
          key={g.id}
          onClick={() => onChange(g.id as any)}
          className={cn(
            "flex-1 border py-12 text-lg font-light transition-all",
            value === g.id ? "border-[#222222] bg-[#222222] text-white" : "border-[#f0f0f0] text-[#888888]"
          )}
        >
          {g.label}
        </button>
      ))}
    </div>
  );
}
