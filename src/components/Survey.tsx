import { useState } from 'react';
import { TaxType, SurveyState } from '../types';
import { ChevronLeft, ChevronRight, User, Briefcase, Users, Check, Info, Sparkles, Home, CreditCard, GraduationCap, AlertCircle, BookOpen, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface SurveyProps {
  onComplete: (state: SurveyState) => void;
  onCancel: () => void;
}

export default function Survey({ onComplete, onCancel }: SurveyProps) {
  const [taxType, setTaxType] = useState<TaxType>('');
  const [step, setStep] = useState<number>(1); // 1: 직업선택, 2: 주거/가족, 3: 일상소비, 4: 미래준비
  const [income, setIncome] = useState<number>(4500); // 연소득 디폴트 4500만원
  const [monthlyRentAmount, setMonthlyRentAmount] = useState<number>(50); // 월세액 디폴트 50만원
  
  const [checklist, setChecklist] = useState({
    // 주거 및 가족 환경 (Step 2-1)
    hasDependents: false,
    isDoubleIncome: false,
    isSpecialDeduction: false,
    hasOtherHousingAndFamily: false,
    hasMonthlyRent: false,
    hasJeonseLoan: false,
    hasHousingSubscription: false,
    hasHomeLoan: false,

    // 일상 소비 및 지출 (Step 2-2)
    highTransitUse: false,
    frequentMarketUse: false,
    highMedicalExpense: false,
    hasDonationReceipt: false,
    hasOtherSpending: false,

    // 미래 준비 및 자기개발 (Step 2-3)
    repayingStudentLoan: false,
    hasGraduateSchoolExpense: false,
    hasPensionAccount: false,
    hasOtherFuturePrep: false,
  });

  const [isDiagnosing, setIsDiagnosing] = useState(false);

  // 단계 이동 제어 로직
  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      setIsDiagnosing(true);
      setTimeout(() => {
        setIsDiagnosing(false);
        onComplete({
          taxType,
          income,
          monthlyRentAmount: checklist.hasMonthlyRent ? monthlyRentAmount : 0,
          checklist
        });
      }, 1600);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onCancel();
    }
  };

  const selectTaxType = (type: TaxType) => {
    setTaxType(type);
    setStep(2); // 직업 선택 즉시 Step 2-1로 이동
  };

  const toggleChecklist = (key: keyof typeof checklist) => {
    setChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // 진행 표시 변수 계산
  const getStepTitle = () => {
    switch (step) {
      case 1: return '직업 및 소득 유형 선택';
      case 2: return 'Step 2-1: 주거 및 가족 환경';
      case 3: return 'Step 2-2: 일상 소비 및 지출';
      case 4: return 'Step 2-3: 미래 준비 및 자기개발';
      default: return '';
    }
  };

  const getProgressPercentage = () => {
    return (step / 4) * 100;
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
      
      {/* 상단 프로그레스 바 영역 */}
      <div className="bg-slate-50 border-b border-slate-100 px-6 sm:px-8 py-5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
            {step === 1 ? 'Step 1' : step === 2 ? 'Step 2-1' : step === 3 ? 'Step 2-2' : 'Step 2-3'}
          </span>
          <span className="text-xs text-slate-700 font-bold font-display">
            {getStepTitle()}
          </span>
        </div>
        <div className="w-32 bg-slate-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full transition-all duration-300"
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      </div>

      {isDiagnosing ? (
        <div className="flex-1 p-12 flex flex-col items-center justify-center space-y-6">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 border-4 border-blue-50 rounded-full" />
            <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-blue-600">
              <Sparkles size={24} className="animate-pulse" />
            </div>
          </div>
          <div className="space-y-2 text-center">
            <h3 className="text-xl font-bold text-slate-800 font-display">TaxBuddy 맞춤 세법 최적화 분석 중</h3>
            <p className="text-xs text-slate-400">주민번호 수집 없이 안전한 로컬 세법 연산 알고리즘을 통해 진단서를 가공하고 있습니다.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between p-6 sm:p-8">
          
          <div className="flex-1">
            {/* STEP 1: 직업 및 소득 유형 선택 */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="text-center space-y-2">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
                    보안 안심 가이드 개시
                  </span>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight font-display">소득 유형을 선택해 주세요</h2>
                  <p className="text-xs sm:text-sm text-slate-400">직무 및 고유 세법 특수성에 따라 절세 추천 공제와 필요 서류가 맞춤 배정됩니다.</p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 pt-2">
                  {/* 1. 일반 직장인 */}
                  <button
                    onClick={() => selectTaxType('worker')}
                    className="flex items-start gap-4 p-5 text-left bg-slate-50 hover:bg-blue-50/40 border border-slate-100 hover:border-blue-200 rounded-3xl transition-all group"
                    id="btn-select-worker"
                  >
                    <div className="p-3.5 bg-blue-100 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform shrink-0">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-sm sm:text-base font-display">일반 직장인 (근로소득 회사 연말정산)</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">회사에 소속되어 근로소득세를 납부하며, 연초(1월에서 2월 사이)에 연말정산 서류를 회사에 일괄 제출하시는 분</p>
                    </div>
                  </button>

                  {/* 2. 공무원 / 교직원 */}
                  <button
                    onClick={() => selectTaxType('public')}
                    className="flex items-start gap-4 p-5 text-left bg-slate-50 hover:bg-emerald-50/40 border border-slate-100 hover:border-emerald-200 rounded-3xl transition-all group"
                    id="btn-select-public"
                  >
                    <div className="p-3.5 bg-emerald-100 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform shrink-0">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-sm sm:text-base font-display">공무원 / 교직원 (기여금 및 맞춤형 복지포인트)</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">공무원연금 기여금 납입 전액 공제 혜택과 배정받은 맞춤형 복지포인트의 비과세 소득 처리가 필요하신 공공 직군 종사자분</p>
                    </div>
                  </button>

                  {/* 3. 프리랜서 / N잡러 / 크리에이터 */}
                  <button
                    onClick={() => selectTaxType('freelancer')}
                    className="flex items-start gap-4 p-5 text-left bg-slate-50 hover:bg-indigo-50/40 border border-slate-100 hover:border-indigo-200 rounded-3xl transition-all group"
                    id="btn-select-freelancer"
                  >
                    <div className="p-3.5 bg-indigo-100 text-indigo-600 rounded-2xl group-hover:scale-110 transition-transform shrink-0">
                      <User size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-sm sm:text-base font-display">프리랜서 / N잡러 / 크리에이터</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">3.3% 원천징수 대상이거나 근로소득과 사업소득이 혼합되어, 매년 5월 종합소득세 신고를 통해 환급을 확정 지으시는 분</p>
                    </div>
                  </button>

                  {/* 4. 종교인 */}
                  <button
                    onClick={() => selectTaxType('religious')}
                    className="flex items-start gap-4 p-5 text-left bg-slate-50 hover:bg-amber-50/40 border border-slate-100 hover:border-amber-200 rounded-3xl transition-all group"
                    id="btn-select-religious"
                  >
                    <div className="p-3.5 bg-amber-100 text-amber-600 rounded-2xl group-hover:scale-110 transition-transform shrink-0">
                      <Users size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-sm sm:text-base font-display">종교인 (종교인소득 기타소득 또는 근로소득 선택)</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">종교 단체로부터 소득을 수령하며 세법 가이드상 기타소득(고율 필요경비율 적용) 또는 근로소득 구분 선택 정산이 요구되시는 분</p>
                    </div>
                  </button>

                  {/* 5. 파트타임 / 아르바이트 */}
                  <button
                    onClick={() => selectTaxType('parttime')}
                    className="flex items-start gap-4 p-5 text-left bg-slate-50 hover:bg-sky-50/40 border border-slate-100 hover:border-sky-200 rounded-3xl transition-all group"
                    id="btn-select-parttime"
                  >
                    <div className="p-3.5 bg-sky-100 text-sky-600 rounded-2xl group-hover:scale-110 transition-transform shrink-0">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-sm sm:text-base font-display">파트타임 / 아르바이트 (단기 근로 또는 일용직)</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">매번 공제당했던 3.3% 원천세액을 5월 종합소득세 정산 신청을 통하여 전액 환급 청구받고자 하시는 영세 소득자분</p>
                    </div>
                  </button>

                  {/* 6. 기타 */}
                  <button
                    onClick={() => selectTaxType('other')}
                    className="flex items-start gap-4 p-5 text-left bg-slate-50 hover:bg-slate-100/60 border border-slate-100 hover:border-slate-300 rounded-3xl transition-all group"
                    id="btn-select-other"
                  >
                    <div className="p-3.5 bg-slate-100 text-slate-500 rounded-2xl group-hover:scale-110 transition-transform shrink-0">
                      <HelpCircle size={20} />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-sm sm:text-base font-display">기타 (상기 직군에 해당하지 않는 소득자)</h3>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">비정기 소득자, 퇴직자, 주부, 프리랜서 초기 진입 등 상기 고정 직군 분류에 해당하지 않아 맞춤형 일반 세법 정보가 필요하신 분</p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2-1: 주거 및 가족 환경 (연소득, 월세, 가족환경 등) */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1.5 text-center">
                  <h2 className="text-xl font-extrabold text-slate-800 font-display">주거 및 가족 환경을 설계합니다</h2>
                  <p className="text-xs text-slate-400">보안 유지를 위해 인풋 텍스트 입력창 대신 토글과 슬라이더로만 가계 현황을 안전하게 선택합니다.</p>
                </div>

                {/* 연 소득 입력 슬라이더 */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-600">나의 작년 대략적 총소득</span>
                    <div className="flex items-baseline gap-1 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm">
                      <span className="text-sm font-black text-blue-600">{income.toLocaleString()}</span>
                      <span className="text-[10px] font-bold text-slate-500">만원</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="500"
                    value={income}
                    onChange={(e) => setIncome(parseInt(e.target.value))}
                    className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-slate-400 font-bold">
                    <span>1,000만원</span>
                    <span>5,000만원</span>
                    <span>1억원</span>
                    <span>1억 5,000만원</span>
                  </div>
                </div>

                {/* 주거/가족 세부 체크리스트 (주소 인풋 필드 절대 금지) */}
                <div className="space-y-2.5">
                  <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">주거 및 가족 세부 항목</span>
                  
                  {/* 부양가족 유무 */}
                  <div
                    onClick={() => toggleChecklist('hasDependents')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasDependents
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasDependents ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasDependents && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">기본공제 대상 부양가족 존재</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">연간 소득 100만원 이하이며 연령요건(만 60세 이상 또는 만 20세 이하)을 충족하는 인적공제 대상 가족이 있습니다.</p>
                    </div>
                  </div>

                  {/* 맞벌이 여부 */}
                  <div
                    onClick={() => toggleChecklist('isDoubleIncome')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.isDoubleIncome
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.isDoubleIncome ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.isDoubleIncome && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">배우자 소득이 있는 맞벌이 가구</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">부부 양측이 모두 경제 활동을 수행하며 소득공제 및 카드/의료비 교차 배정 가이드 설계가 필요합니다.</p>
                    </div>
                  </div>

                  {/* 장애인/경로우대 */}
                  <div
                    onClick={() => toggleChecklist('isSpecialDeduction')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.isSpecialDeduction
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.isSpecialDeduction ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.isSpecialDeduction && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">경로우대자(70세 이상) / 장애인 / 한부모 가구</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">부양가족 중 경로우대 대상, 복지카드 등 장애인 자격 소지자가 있거나 혹은 한부모 가장 세대원 요건을 충족합니다.</p>
                    </div>
                  </div>

                  {/* 월세 지출 토글 */}
                  <div
                    onClick={() => toggleChecklist('hasMonthlyRent')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasMonthlyRent
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasMonthlyRent ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasMonthlyRent && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div className="flex-1">
                      <span className="text-xs sm:text-sm font-extrabold block">매달 주거 월세를 정기 지출 중</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">무주택 세대주 또는 소득 사업자로서 계약서상 명시된 주택 임차 월세를 직접 내고 거주하고 있습니다.</p>
                      
                      {checklist.hasMonthlyRent && (
                        <div className="mt-4 pt-3 border-t border-blue-200/40 space-y-3 animate-in fade-in duration-200" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-extrabold text-blue-700">매달 납입 중인 월세 세액</span>
                            <div className="flex items-baseline gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm">
                              <span className="text-xs font-black text-slate-800">{monthlyRentAmount}</span>
                              <span className="text-[9px] font-bold text-slate-500">만원</span>
                            </div>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="200"
                            step="5"
                            value={monthlyRentAmount}
                            onChange={(e) => setMonthlyRentAmount(parseInt(e.target.value))}
                            className="w-full accent-blue-600 h-1"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 전세자금대출 유무 */}
                  <div
                    onClick={() => toggleChecklist('hasJeonseLoan')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasJeonseLoan
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasJeonseLoan ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasJeonseLoan && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">전세자금 대출 원리금 상환 진행</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">무주택자로서 금융사 등에서 전세 대출을 실행해 전세보증금 원금 및 이자를 매달 정기 상환하고 있습니다.</p>
                    </div>
                  </div>

                  {/* 주택청약 종합저축 */}
                  <div
                    onClick={() => toggleChecklist('hasHousingSubscription')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasHousingSubscription
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasHousingSubscription ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasHousingSubscription && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">주택청약 종합저축 정기 저축 중</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">내 집 마련 청약 자격을 얻기 위해 시중 주거래 금융기관을 통하여 주택청약저축을 상시 정기 납입하고 있습니다.</p>
                    </div>
                  </div>

                  {/* 내 집 마련 장기주택저당차입금 */}
                  <div
                    onClick={() => toggleChecklist('hasHomeLoan')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasHomeLoan
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasHomeLoan ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasHomeLoan && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">장기 주택담보대출 이자 상환 중 (자가 소유)</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">기준시가 6억원 이하 자가 주택 구매를 위해 시중 은행에서 실행한 장기 주담대 부채 이자를 매달 은행에 납부하고 있습니다.</p>
                    </div>
                  </div>

                  {/* 기타 주거 및 가족 관련 특이사항 */}
                  <div
                    onClick={() => toggleChecklist('hasOtherHousingAndFamily')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasOtherHousingAndFamily
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasOtherHousingAndFamily ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasOtherHousingAndFamily && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">기타 주거 및 가족 관련 특이사항</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">가족 부양, 독립 가구 세대주 구성, 혹은 주거 형태에서 상기 예시 외의 개별적이고 특수한 예외 사항이 존재합니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2-2: 일상 소비 및 지출 */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1.5 text-center">
                  <h2 className="text-xl font-extrabold text-slate-800 font-display">일상 소비 및 지출 영역을 체크합니다</h2>
                  <p className="text-xs text-slate-400">한 해 동안 대다수를 점유했던 결제 형태나 병원비 영수증 등을 체크해 최상의 감면을 대입합니다.</p>
                </div>

                <div className="space-y-2.5">
                  <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">소비 및 지출 세부 항목</span>

                  {/* 대중교통 이용 */}
                  <div
                    onClick={() => toggleChecklist('highTransitUse')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.highTransitUse
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.highTransitUse ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.highTransitUse && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">대중교통(지하철, 시내외버스, KTX, SRT 등) 이용 비중 높음</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">일률적 대중교통 수단을 빈번히 애용해 신용/체크카드에 교통 이용 대금 납부 이력이 많이 누적되어 있습니다.</p>
                    </div>
                  </div>

                  {/* 전통시장 자주 이용 */}
                  <div
                    onClick={() => toggleChecklist('frequentMarketUse')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.frequentMarketUse
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.frequentMarketUse ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.frequentMarketUse && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">재래시장, 골목상권 전통시장 구역 결제 잦음</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">재래시장 내 식음 상점가, 온누리상품권 취급 가맹 점포나 비품 비구입 장소에서의 카드 사용이 잦습니다.</p>
                    </div>
                  </div>

                  {/* 의료비 지출 많음 */}
                  <div
                    onClick={() => toggleChecklist('highMedicalExpense')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.highMedicalExpense
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.highMedicalExpense ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.highMedicalExpense && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">올해 본인 또는 가구 구성원의 병원비/의료비 정기 지출이 과다했음</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">질병 치료비, 수술비, 정기 약값 처방을 받았거나 혹은 시력교정용 안경/콘택트렌즈 구입 영수증 보유 대상자입니다.</p>
                    </div>
                  </div>

                  {/* 기부금 영수증 */}
                  <div
                    onClick={() => toggleChecklist('hasDonationReceipt')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasDonationReceipt
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasDonationReceipt ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasDonationReceipt && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">사찰 시주금, 정기 후원, 종교단체 기부금 전표 보유</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">지정 자선단체, 공익기구 및 등록된 소속 종교기관에 연간 자발적인 기부 헌금을 입금하고 기부 확인증 수령이 가능합니다.</p>
                    </div>
                  </div>

                  {/* 기타 지출 항목 */}
                  <div
                    onClick={() => toggleChecklist('hasOtherSpending')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasOtherSpending
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasOtherSpending ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasOtherSpending && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">기타 지출 항목</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">도서/공연 등 문화비, 경조사 축조의금, 직무 유지 비용 등 상기 분류에 나열되지 않은 개별 비품 소비나 지출 이력이 있습니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2-3: 미래 준비 및 자기개발 */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1.5 text-center">
                  <h2 className="text-xl font-extrabold text-slate-800 font-display">미래 준비 및 자기개발 환경을 조율합니다</h2>
                  <p className="text-xs text-slate-400">학자금 부담, 나를 위한 투자 학비 및 핵심 금융 세제 상품 보유 현황을 점검합니다.</p>
                </div>

                <div className="space-y-2.5">
                  <span className="text-xs font-black text-slate-500 block uppercase tracking-wider">미래 준비 및 자기개발 항목</span>

                  {/* 학자금 대출 */}
                  <div
                    onClick={() => toggleChecklist('repayingStudentLoan')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.repayingStudentLoan
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.repayingStudentLoan ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.repayingStudentLoan && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">정부/공공 학자금 대출 원금 및 이자 상환 중</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">취업 후 상환 학자금 및 한국장학재단 실행 대출 등 대학 등록금 대부금을 자기 책임으로 지속 상환 중에 있습니다.</p>
                    </div>
                  </div>

                  {/* 대학원 등록금 */}
                  <div
                    onClick={() => toggleChecklist('hasGraduateSchoolExpense')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasGraduateSchoolExpense
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasGraduateSchoolExpense ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasGraduateSchoolExpense && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">근로자 혹은 프리랜서 본인의 직무 연관 대학원 학비 전액 납부</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">직장 또는 사업 목적의 전공 실무 능력 극대화를 위해 전문/일반 야간 특수 대학원 등에 자력 등록금을 투입했습니다.</p>
                    </div>
                  </div>

                  {/* 연금저축/IRP */}
                  <div
                    onClick={() => toggleChecklist('hasPensionAccount')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasPensionAccount
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasPensionAccount ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasPensionAccount && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">개인연금저축(보험·신탁·펀드) 및 개인형 퇴직연금(IRP) 납입</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">매달 정기적 또는 년말 일시금 형태로 세무 혜택 한도를 보유한 연금 계좌에 전액 저축 납입을 추진하고 계십니다.</p>
                    </div>
                  </div>

                  {/* 기타 자산 관리 항목 */}
                  <div
                    onClick={() => toggleChecklist('hasOtherFuturePrep')}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all select-none flex items-start gap-3.5 ${
                      checklist.hasOtherFuturePrep
                        ? 'bg-blue-50/40 border-blue-300 text-blue-900 shadow-sm'
                        : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      <div className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                        checklist.hasOtherFuturePrep ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {checklist.hasOtherFuturePrep && <Check size={12} strokeWidth={3} />}
                      </div>
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold block">기타 자산 관리 및 자기개발 항목</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">소기업 소상공인 공제 가입, 저축성 보험 이력, 청년 저축성 계좌 개설 등 미래 자산 형성을 위한 특수한 저축이 있습니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 하단 탐색 제어 버튼군 (하단 고정) */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-8 shrink-0">
            <button
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 px-4 py-2.5 hover:bg-slate-50 rounded-xl transition-all"
              id="btn-survey-prev"
            >
              <ChevronLeft size={16} />
              {step === 1 ? '대시보드로 가기' : '이전 단계로'}
            </button>
            
            {step > 1 && (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3.5 rounded-xl shadow-md shadow-blue-500/10 active:scale-95 transition-all"
                id="btn-survey-next"
              >
                {step === 4 ? 'AI 맞춤 세무 진단 결과 확인' : '다음 단계로'}
                <ChevronRight size={16} />
              </button>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
