import { SurveyState } from '../types';
import { diagnoseTax } from '../data/taxData';
import { RefreshCw, Download, FileText, CheckCircle, Award, TrendingDown, AlertCircle, ExternalLink, Printer, Copy, Check } from 'lucide-react';
import Tooltip from './Tooltip';
import { motion } from 'motion/react';
import { useState } from 'react';

interface ResultProps {
  surveyState: SurveyState;
  onReset: () => void;
}

export default function Result({ surveyState, onReset }: ResultProps) {
  const { taxType, income } = surveyState;
  
  // 세무 진단 로직 가동
  const { deductions, totalEstimatedSavings, requiredDocuments } = diagnoseTax(surveyState);

  // 문서 체크 상태 관리
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const toggleDoc = (doc: string) => {
    setCheckedDocs(prev => ({
      ...prev,
      [doc]: !prev[doc]
    }));
  };

  // 소득 유형 한글 변환
  const taxTypeNames = {
    worker: '일반 근로소득자 (직장인)',
    public: '공무원 / 교직원 소득자',
    freelancer: '3.3% 프리랜서 / N잡러 / 크리에이터',
    religious: '종교인 소득자',
    parttime: '파트타임 / 아르바이트 소득자',
    '': '미지정'
  };

  // 진단 요약 한줄평 도출 로직
  const getAIReportSummary = () => {
    if (taxType === 'freelancer') {
      return '프리랜서 절세의 핵심은 업무 목적의 실질적 비용 입증과 노란우산공제 세무 기장입니다. 직장인 대상의 특별의료비나 학자금 세액공제는 직접 매칭되지 않으므로, 누락 없이 장부 기재 전표와 기납부세액 3.3% 환급 처리에 집중해야 최대 절세 성과를 창출할 수 있습니다.';
    }
    if (taxType === 'public') {
      return '공무원 및 교직원 전용 연금 기여금 공제는 별도 한도 한선 없이 100% 전액 반영되므로 안심하셔도 좋습니다. 다만, 배정받은 맞춤형 복지포인트로 지출해 지급받은 단체 실손보험 환급비 등은 의료비 세액공제 신청 시 중복 적용을 제외하여 세무 추징 위험을 사전에 차단하세요.';
    }
    if (taxType === 'religious') {
      return '종교인 소득세법의 특별 분류에 근거하여 최대 80%의 필요경비율이 인정되는 기타소득 신고를 택하는 것이 대다수의 경우에 세액 최적화를 가져다 줍니다. 본인의 타 공제 증빙과 대조하여 최적의 신고 옵션을 조율하고 지정기부금 영수증을 누락 없이 매칭하세요.';
    }
    if (totalEstimatedSavings > 1500000) {
      return '매우 훌륭하고 합리적인 세무 상태를 달성하고 계십니다! 정기적인 연금저축/IRP 납부 및 철저한 주거 월세 전입, 부양가족 인적 공제 연계로 상위 10%의 세테크 능력을 보이고 있습니다. 누락 서류 제출을 마감 전까지 최종 완비하세요.';
    }
    if (totalEstimatedSavings < 500000) {
      return '추가적인 세무 환급 공간이 넓게 남아있습니다. 특히 매년 12월 31일 이전 일시 예치가 가능한 개인형 IRP/연금저축 적립이나, 카드 총소비액의 25% 돌파 시점 체크카드 집중 배분 전략을 도입하여 확정 세금 환급액을 적극적으로 늘려갈 것을 제안합니다.';
    }
    return '표준적이고 안정적인 환급 체계를 구축하고 계십니다. 주거 계약 주소지의 전입신고 기반 월세 세액공제나 부모님 인적공제의 가족 간 부당 중복 배제 요건을 미세 검증하고, 연말정산 간소화 제외 항목의 외부 서류를 가볍게 구비해 보세요.';
  };

  // 텍스트로 복사하기 기능
  const handleCopyToClipboard = () => {
    const divider = '========================================\n';
    let text = `[TaxBuddy AI 맞춤 세무 진단 결과 보고서]\n`;
    text += `진단 소득 유형: ${taxTypeNames[taxType]}\n`;
    text += `작년 추정 소득: ${income.toLocaleString()}만원\n`;
    text += `추정 절세/환급 총액: 약 ${totalEstimatedSavings.toLocaleString()}원\n`;
    text += divider;
    text += `[AI 세무 종합 처방]\n${getAIReportSummary()}\n`;
    text += divider;
    text += `[나의 소득/세액 공제 리스트]\n`;
    deductions.forEach((item, index) => {
      text += `${index + 1}. ${item.title} (${item.category === 'tax' ? '세액공제' : '소득공제'})\n`;
      text += `   - 예상 절세액: ${item.estimatedAmount}\n`;
      text += `   - 필수 증빙: ${item.hometaxDocument}\n`;
    });
    text += divider;
    text += `[구비 필수 증빙 서류첩 (주민번호/주소 등 민감 식별값 가림 권장)]\n`;
    requiredDocuments.forEach((doc, index) => {
      text += `- [${checkedDocs[doc] ? 'V' : ' '}] ${doc}\n`;
    });
    text += divider;
    text += `* 본 보고서 수치는 현행 세법 기준 간이 연산 결과로, 실 신고 전 세무대리인의 최종 검토를 권장합니다.`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // 인쇄하기 기능
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300 print:p-8 print:bg-white print:text-slate-900" id="taxbuddy-print-area">
      {/* 1. 최상단 요약 & 대화형 카드 */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row gap-6 items-center justify-between relative overflow-hidden print:bg-white print:text-slate-900 print:border-slate-200 print:shadow-none">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold border border-blue-500/20 print:bg-slate-100 print:text-slate-800 print:border-slate-300">
            <Award size={13} />
            AI 세무 분석 결과 리포트
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight font-display print:text-slate-900">
            <span className="text-blue-400 print:text-blue-700">{taxTypeNames[taxType]}</span> 맞춤 진단이 완료되었습니다.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed print:text-slate-600">
            설문하신 소득 구간 <span className="font-bold text-white print:text-slate-900">{income.toLocaleString()}만원</span> 기준으로 가용되는 연간 맞춤형 공제 포트폴리오를 제공합니다.
          </p>
        </div>

        {/* 예상 환급 금액 원형 그래프 */}
        <div className="flex flex-col items-center bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50 shrink-0 w-full md:w-auto print:bg-slate-50 print:border-slate-200">
          <span className="text-xs text-slate-400 font-bold mb-1 print:text-slate-500">추정 절세/환급 규모</span>
          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300 font-display print:text-blue-700 print:bg-none">
            약 {totalEstimatedSavings.toLocaleString()}원
          </span>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400 font-medium print:text-slate-500">
            <TrendingDown size={12} className="text-emerald-400 print:text-emerald-600" />
            세액 감면 및 과세표준 인하 효과 추계
          </div>
        </div>
      </div>

      {/* 액션 버튼 군 (복사하기 & 인쇄하기) */}
      <div className="flex flex-wrap items-center justify-end gap-2.5 print:hidden">
        <button
          onClick={handleCopyToClipboard}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-sm"
          id="btn-copy-result"
        >
          {copied ? (
            <>
              <Check size={14} className="text-emerald-600 animate-bounce" />
              텍스트 복사 완료
            </>
          ) : (
            <>
              <Copy size={14} />
              텍스트로 복사하기
            </>
          )}
        </button>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-sm"
          id="btn-print-result"
        >
          <Printer size={14} />
          리포트 인쇄하기
        </button>
      </div>

      {/* 2. AI 절세 한줄평 및 분석 보고서 */}
      <div className="p-6 bg-gradient-to-r from-slate-50 to-blue-50/50 border border-slate-200/60 rounded-3xl space-y-3.5 print:border-slate-300 print:bg-slate-50">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-blue-700 bg-white shadow-sm border border-blue-100 px-2 py-0.5 rounded-md">
            AI 종합 처방
          </span>
          <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 font-display">지능형 세테크 피드백 리포트</h4>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-semibold">
          {getAIReportSummary()}
        </p>
      </div>

      {/* 개인정보 비수집 안전 고지 배너 */}
      <div className="p-4 bg-amber-50/30 border border-amber-100 rounded-2xl flex items-start gap-3 print:border-slate-200 print:bg-white">
        <AlertCircle size={16} className="text-amber-600 mt-0.5 shrink-0" />
        <div className="space-y-1">
          <h5 className="text-xs font-extrabold text-amber-900">개인정보 보호 및 수집 배제 안내</h5>
          <p className="text-[10px] sm:text-xs text-slate-500 leading-relaxed font-medium">
            텍스버디는 안심할 수 있는 보안을 위해 <span className="font-bold text-amber-800">어떠한 주민등록번호, 실명, 구체적인 거주지 주소도 수집하거나 입력받지 않습니다.</span> 증빙 서류를 회사나 기관에 제출하실 때에도 주민등록번호 뒷자리나 세부 상세 주소는 마스킹(가림) 처리 후 종류만 제출하는 것을 적극 권장합니다.
          </p>
        </div>
      </div>

      {/* 3. 내가 받을 수 있는 최대 공제 항목 리스트 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div>
            <h3 className="text-sm sm:text-base font-black text-slate-800 font-display">
              나의 세법 맞춤형 소득 및 세액 공제 항목
            </h3>
            <p className="text-[10px] sm:text-xs text-slate-400 font-medium">단어 이름 옆의 물음표에 커서를 대시면 알기 쉬운 용어 정의가 표시됩니다.</p>
          </div>
          <span className="text-xs font-bold text-slate-500 font-display">
            총 {deductions.length}건 추천
          </span>
        </div>
 
        <div className="grid grid-cols-1 gap-4">
          {deductions.map((item) => (
            <div
              key={item.id}
              className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col sm:flex-row justify-between gap-4 print:border-slate-200"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold ${
                    item.category === 'tax' ? 'bg-sky-50 text-sky-600 border border-sky-100' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                  }`}>
                    {item.category === 'tax' ? '세액공제' : '소득공제'}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold ${
                    item.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-600' : item.difficulty === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    제출 난이도: {item.difficulty === 'easy' ? '간편' : item.difficulty === 'medium' ? '보통' : '증빙 서류 별도 발급'}
                  </span>
                </div>
                
                <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5 font-display">
                  {item.title}
                  <Tooltip text={item.tooltip} title={item.simplifiedTitle} />
                </h4>
                
                <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <FileText size={12} className="text-blue-500 shrink-0" />
                  필요 증빙서류: <span className="text-slate-600 font-extrabold">{item.hometaxDocument}</span>
                </div>
              </div>

              {/* 금액 혜택 배지 */}
              <div className="flex sm:flex-col items-end justify-between sm:justify-center p-3 bg-slate-50 rounded-2xl border border-slate-100 sm:w-44 text-right shrink-0 print:border-slate-200">
                <span className="text-[9px] font-bold text-slate-400 sm:mb-1">예상 가치</span>
                <span className="text-xs sm:text-sm font-extrabold text-blue-600">
                  {item.estimatedAmount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 홈택스 필수 다운로드 서류 체크리스트 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6 print:border-slate-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Download size={22} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-800">증빙 구비 서류 보관첩 (주민등록번호 마스킹 수집 제한 권장)</h3>
              <p className="text-[10px] sm:text-xs text-slate-400">준비 완료된 서류를 체크해서 체계적으로 보관하세요.</p>
            </div>
          </div>
          <a
            href="https://www.hometax.go.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-extrabold shrink-0 print:hidden"
          >
            국세청 홈택스 바로가기
            <ExternalLink size={12} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {requiredDocuments.map((docName, index) => (
            <div
              key={index}
              onClick={() => toggleDoc(docName)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 select-none ${
                checkedDocs[docName]
                  ? 'bg-emerald-50/50 border-emerald-300/80 text-emerald-900 shadow-sm'
                  : 'bg-slate-50/30 border-slate-100 hover:border-slate-200 text-slate-700'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {checkedDocs[docName] ? (
                  <CheckCircle size={18} className="text-emerald-600 fill-emerald-100" />
                ) : (
                  <div className="w-[18px] h-[18px] rounded-full border-2 border-slate-300" />
                )}
              </div>
              <div className="space-y-1">
                <span className={`text-xs sm:text-sm font-bold ${checkedDocs[docName] ? 'line-through text-slate-400' : ''}`}>
                  {docName}
                </span>
                <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                  {docName.includes('간소화') 
                    ? '홈택스 연말정산 간소화 메뉴에서 한 번에 조회가 가능합니다.' 
                    : docName.includes('계약서') || docName.includes('이체')
                    ? '월세 계약서 사본과 계좌 이체 영수증 또는 모바일 금융앱의 이체 결과서를 준비하십시오. (주민등록번호나 상세 주소의 입력을 요구하지 않는 안전 증빙)'
                    : '가까운 행정복지센터나 정부24 웹사이트를 통하여 간단히 발급받으실 수 있습니다.'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. 면책 및 하단 정산 */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-6 border-t border-slate-100 print:border-slate-300">
        <div className="flex items-center gap-2.5 text-slate-400 max-w-lg">
          <AlertCircle size={20} className="shrink-0 text-slate-300" />
          <p className="text-[10px] sm:text-xs leading-relaxed">
            본 서비스의 진단과 연산 수치는 현행 세법(2025/2026년 기준)을 기초로 연산된 간이 시뮬레이션 가이드라인이며 개별 납세 환경에 따라 달라질 수 있습니다. <span className="font-extrabold text-slate-500">실제 신고나 원천징수 서류 제출 전에는 국세청 홈택스 공식 모의 계산 메뉴 또는 전문 세무대리인의 검토를 적극 권장합니다.</span>
          </p>
        </div>

        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-6 py-3.5 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl active:scale-95 transition-all shadow-md shrink-0 w-full sm:w-auto justify-center print:hidden"
          id="btn-survey-reset"
        >
          <RefreshCw size={15} />
          진단 다시 하기
        </button>
      </div>
    </div>
  );
}
