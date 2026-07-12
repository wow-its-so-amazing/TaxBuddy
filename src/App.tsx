/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Dashboard from './components/Dashboard';
import Survey from './components/Survey';
import Result from './components/Result';
import Chatbot from './components/Chatbot';
import { SurveyState } from './types';
import { HelpCircle, MessageSquare, Receipt, Sparkles, Shield, User, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [view, setView] = useState<'home' | 'survey' | 'result'>('home');
  const [surveyState, setSurveyState] = useState<SurveyState>({
    taxType: '',
    income: 4500,
    monthlyRentAmount: 50,
    checklist: {
      hasDependents: false,
      isDoubleIncome: false,
      isSpecialDeduction: false,
      hasOtherHousingAndFamily: false,
      hasMonthlyRent: false,
      hasJeonseLoan: false,
      hasHousingSubscription: false,
      hasHomeLoan: false,
      highTransitUse: false,
      frequentMarketUse: false,
      highMedicalExpense: false,
      hasDonationReceipt: false,
      hasOtherSpending: false,
      repayingStudentLoan: false,
      hasGraduateSchoolExpense: false,
      hasPensionAccount: false,
      hasOtherFuturePrep: false,
    }
  });
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleStartSurvey = () => {
    setView('survey');
  };

  const handleCompleteSurvey = (finalState: SurveyState) => {
    setSurveyState(finalState);
    setView('result');
  };

  const handleCancelSurvey = () => {
    setView('home');
  };

  const handleResetSurvey = () => {
    setView('home');
    setSurveyState({
      taxType: '',
      income: 4500,
      monthlyRentAmount: 50,
      checklist: {
        hasDependents: false,
        isDoubleIncome: false,
        isSpecialDeduction: false,
        hasOtherHousingAndFamily: false,
        hasMonthlyRent: false,
        hasJeonseLoan: false,
        hasHousingSubscription: false,
        hasHomeLoan: false,
        highTransitUse: false,
        frequentMarketUse: false,
        highMedicalExpense: false,
        hasDonationReceipt: false,
        hasOtherSpending: false,
        repayingStudentLoan: false,
        hasGraduateSchoolExpense: false,
        hasPensionAccount: false,
        hasOtherFuturePrep: false,
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-blue-100">
      
      {/* 1. Left Navigation Sidebar (Geometric Balance Theme) */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col p-6 shadow-2xl shrink-0 border-r border-slate-800">
        {/* Logo area */}
        <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={handleResetSurvey} id="brand-logo">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Receipt size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-1 font-display">
              TaxBuddy
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">AI 연말정산 비서</p>
          </div>
        </div>

        {/* Sidebar Navigations */}
        <nav className="space-y-2 flex-1">
          <button
            onClick={handleResetSurvey}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-semibold text-xs sm:text-sm text-left ${
              view === 'home'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Sparkles size={16} />
            홈 대시보드
          </button>
          <button
            onClick={handleStartSurvey}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-semibold text-xs sm:text-sm text-left ${
              view === 'survey' || view === 'result'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <User size={16} />
            맞춤 공제 진단
          </button>
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-semibold text-xs sm:text-sm text-left ${
              isChatOpen
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <MessageSquare size={16} />
            실시간 AI 챗봇
          </button>
        </nav>

        {/* Sidebar Bottom Security Notice */}
        <div className="mt-8">
          <div className="p-4 bg-slate-800/80 border border-slate-700/50 rounded-2xl">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">보안 수칙 안내</p>
            <p className="text-[11px] leading-relaxed text-slate-300 italic">
              입력하신 수치와 소득 정보는 서버에 일절 저장되지 않고 전적으로 안전하게 로컬에서 연산됩니다.
            </p>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Sub Header for welcoming */}
        <header className="bg-white border-b border-slate-100 px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-slate-900 font-display">안녕하세요, 회원님!</h2>
            <p className="text-xs text-slate-500">올해 세액공제와 환급 혜택을 단 하나도 놓치지 않도록 TaxBuddy가 기하학적 균형에 맞추어 가이드합니다.</p>
          </div>
          <div className="flex gap-2">
            {view !== 'survey' && (
              <button
                onClick={handleStartSurvey}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-100 flex items-center gap-1.5"
              >
                <Sparkles size={14} />
                나의 세금 비서 시작하기
              </button>
            )}
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <MessageSquare size={14} className="text-blue-600" />
              챗봇 상담
            </button>
          </div>
        </header>

        {/* Core Content Views */}
        <main className="flex-1 p-6 sm:p-8 max-w-5xl w-full mx-auto">
          <AnimatePresence mode="wait">
            {view === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <Dashboard
                  onStartSurvey={handleStartSurvey}
                  onOpenChat={() => setIsChatOpen(true)}
                />
              </motion.div>
            )}

            {view === 'survey' && (
              <motion.div
                key="survey"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <Survey
                  onComplete={handleCompleteSurvey}
                  onCancel={handleCancelSurvey}
                />
              </motion.div>
            )}

            {view === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <Result
                  surveyState={surveyState}
                  onReset={handleResetSurvey}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer Disclaimer */}
        <footer className="bg-white border-t border-slate-100 py-6 px-6 sm:px-8 mt-auto">
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-slate-300" />
                <p>본 서비스는 개인 금융 데이터를 서버에 수집하지 않으며, 2026년도 최신 세법 규칙을 반영하고 있습니다.</p>
              </div>
              <p className="font-semibold text-slate-400 shrink-0 uppercase tracking-widest">© 2026 TAXBUDDY AI SYSTEM</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl text-[10px] sm:text-xs text-slate-400/80 leading-relaxed border border-slate-100 flex items-start gap-2.5">
              <AlertCircle size={14} className="text-slate-400 mt-0.5 shrink-0" />
              <p>
                <span className="font-bold text-slate-500">면책 조항:</span> 본 서비스의 가이드는 간이 분석용 보조 자료이며 세법 개정이나 실무 정산 기준에 따라 실제 수치와 오차가 존재할 수 있습니다. 완벽한 연말정산 신고를 위해서는 국세청 홈택스 공식 모의계산 또는 세무사 등 전문가의 확인을 꼭 거치시기 바랍니다.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* 3. AI 세무 챗봇 팝업 */}
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Floater triggering button */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-4 bg-slate-900 hover:bg-blue-600 active:scale-95 text-white rounded-full shadow-2xl transition-all flex items-center justify-center group"
          id="btn-floating-chat"
          title="실시간 AI 세무 상담"
        >
          <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 text-xs font-bold whitespace-nowrap">
            텍스버디 챗봇 상담
          </span>
        </button>
      )}
    </div>
  );
}

