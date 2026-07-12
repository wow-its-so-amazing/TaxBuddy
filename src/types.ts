export type TaxType = 'worker' | 'public' | 'freelancer' | 'religious' | 'parttime' | 'other' | '';

export interface SurveyState {
  taxType: TaxType;
  income: number;          // 연 소득 (만원 단위)
  monthlyRentAmount: number; // 월세 세액공제용 월세액 (만원 단위)
  checklist: {
    // 인적/가족
    hasDependents: boolean;
    isDoubleIncome: boolean;
    isSpecialDeduction: boolean;
    hasOtherHousingAndFamily: boolean; // 기타 주거 및 가족 관련 특이사항
    
    // 주거 형태
    hasMonthlyRent: boolean;
    hasJeonseLoan: boolean;
    hasHousingSubscription: boolean;
    hasHomeLoan: boolean;

    // 소비/지출
    highTransitUse: boolean;
    frequentMarketUse: boolean;
    highMedicalExpense: boolean;
    hasDonationReceipt: boolean;
    hasOtherSpending: boolean; // 기타 지출 항목

    // 자기개발/기타
    repayingStudentLoan: boolean;
    hasGraduateSchoolExpense: boolean;
    hasPensionAccount: boolean;
    hasOtherFuturePrep: boolean; // 기타 자산 관리 항목
  };
}

export interface TaxSchedule {
  id: string;
  title: string;
  period: string;
  target: string;
  description: string;
  status: 'upcoming' | 'active' | 'completed';
}

export interface DeductionItem {
  id: string;
  category: 'income' | 'tax'; // 소득공제 / 세액공제
  title: string;
  simplifiedTitle: string;
  description: string;
  tooltip: string;
  estimatedAmount: string;
  hometaxDocument: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface HometaxDocument {
  id: string;
  name: string;
  category: string;
  howToGet: string;
  importance: 'essential' | 'recommended' | 'optional';
}
