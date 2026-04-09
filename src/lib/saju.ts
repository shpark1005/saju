import { calculateFourPillars, BirthInfo } from 'manseryeok';

/**
 * 사용자 입력 데이터를 바탕으로 사주 8글자를 추출합니다.
 */
export function getSajuResult(data: {
  year: string;
  month: string;
  day: string;
  hour?: string;
  isLunar: boolean;
}) {
  try {
    const birthInfo: BirthInfo = {
      year: parseInt(data.year),
      month: parseInt(data.month),
      day: parseInt(data.day),
      hour: data.hour ? parseInt(data.hour.split(':')[0]) : 0,
      minute: data.hour ? parseInt(data.hour.split(':')[1]) : 0,
      isLunar: data.isLunar,
    };

    const result = calculateFourPillars(birthInfo);
    
    // UI에서 사용하기 편한 형태로 변환
    return {
      pillars: result.toObject(), // { year: '임신', month: '경술', day: '계유', hour: '을묘' }
      hanja: result.toHanjaObject(), // { year: { korean: '임신', hanja: '壬申' }, ... }
      toString: result.toString(),
    };
  } catch (error) {
    console.error('Saju calculation error:', error);
    return null;
  }
}
