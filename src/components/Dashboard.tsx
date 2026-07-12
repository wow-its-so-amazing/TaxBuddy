import { taxSchedules } from '../data/taxData';
import { Calendar, ChevronRight, Award, Receipt, AlertCircle, ShieldAlert, Sparkles } from 'lucide-react';
import Tooltip from './Tooltip';
import { motion } from 'motion/react';

interface DashboardProps {
  onStartSurvey: () => void;
  onOpenChat: () => void;
}

export default function Dashboard({ onStartSurvey, onOpenChat }: DashboardProps) {
  // 간단한 세무 토막 상식 꿀팁 리스트
  const taxTips = [
    {
      id: 'tip-1',
      badge: '꿀팁',
      title: '카드 소비 황금비율 채우셨나요?',
      desc: '연봉의 25%까지는 할인 많은 신용카드, 그 이상부턴 체크카드가 유리해요!',
      target: 'creditCardLimit'
    },
    {
      id: 'tip-2',
      badge: '중요',
      title: '따로 사시는 만 60세 이상 부모님도 공제 가능!',
      desc: '주민등록등본 상 다른 곳에 거주하셔도 실제 부양한다면 인적공제가 적용됩니다.',
      target: 'dependents'
    },
    {
      id: 'tip-3',
      badge: '한도',
      title: '연금계좌로 세금 돌려받기',
      desc: 'IRP에 납입하면 연 최대 900만원의 15%인 135만원까지 환급받을 수 있어요.',
      target: 'pensionSaving'
    }
  ];

  return (
    <div className="space-y-8">
      {/* 히어로 환영 섹션 */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 rounded-3xl p-8 text-white shadow-xl border border-slate-800"
      >
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-10 translate-y-10 scale-150">
          <Sparkles size={300} />
        </div>

        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold border border-blue-500/30">
            <Sparkles size={12} />
            AI 기반 실시간 맞춤 절세 설계
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight font-display">
            어려운 세금 고민,<br />
            이제 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">텍스버디</span>가 해결해 드립니다.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            나에게 딱 맞는 세액공제 체크리스트부터 필수 제출 서류까지, 주민등록번호 수집 없이 프론트엔드 단에서 안전하게 진단받으세요.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onStartSurvey}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-950/50 hover:shadow-blue-500/20 active:scale-95 transition-all text-base font-display"
              id="btn-start-survey"
            >
              나의 세금 비서 시작하기
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onOpenChat}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold rounded-2xl border border-slate-700 active:scale-95 transition-all text-base"
              id="btn-open-chat"
            >
              세무 용어 즉시 물어보기
            </button>
          </div>
        </div>
      </motion.div>

      {/* 세무 정보 꿀팁 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {taxTips.map((tip, index) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                  tip.badge === '중요' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {tip.badge}
                </span>
                <Tooltip text="소득에서 차감되는 한도 및 꿀팁입니다." title={tip.title} />
              </div>
              <h3 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors mb-1.5 font-display">
                {tip.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {tip.desc}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-blue-500 transition-colors">
              <span>자세히 보기</span>
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 일정 타임라인 섹션 */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Calendar size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 font-display">세금 신고 & 연말정산 타임라인</h2>
              <p className="text-xs text-slate-400">놓치면 가산세! 올해 꼭 챙겨야 할 세무 일정</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full font-display">
            2026년 최신 세법 반영
          </span>
        </div>

        {/* 세로 타임라인 레이아웃 */}
        <div className="relative border-l border-slate-100 ml-4 pl-6 space-y-8 py-2">
          {taxSchedules.map((schedule) => (
            <div key={schedule.id} className="relative group">
              {/* 타임라인 점 */}
              <div className={`absolute -left-10 top-1 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center transition-all ${
                schedule.status === 'active'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                  : schedule.status === 'completed'
                    ? 'bg-slate-200 text-slate-400'
                    : 'bg-slate-100 text-slate-400'
              }`}>
                {schedule.status === 'completed' ? (
                  <Receipt size={12} />
                ) : (
                  <Calendar size={12} />
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className={`font-bold text-sm sm:text-base font-display ${
                    schedule.status === 'active' ? 'text-slate-900 font-extrabold' : 'text-slate-700'
                  }`}>
                    {schedule.title}
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    schedule.status === 'active'
                      ? 'bg-blue-600 text-white animate-pulse'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {schedule.status === 'active' ? '현재 진행 중' : schedule.status === 'completed' ? '종료' : '예정'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="text-blue-600 bg-blue-50/50 px-1.5 py-0.5 rounded-md">{schedule.period}</span>
                  <span className="text-indigo-600 bg-indigo-50/50 px-1.5 py-0.5 rounded-md">대상: {schedule.target}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                  {schedule.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 보안 안내 배너 */}
      <div className="bg-emerald-50/50 rounded-3xl p-5 border border-emerald-100 flex items-start gap-3.5">
        <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg">
          <ShieldAlert size={18} />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-emerald-800 font-display">안전한 데이터 보증 및 안내</h4>
          <p className="text-xs text-emerald-700/80 leading-relaxed">
            텍스버디는 어떠한 주민등록번호나 계좌번호도 요구하지 않습니다. 입력하신 모든 수치는 사용자의 웹 브라우저 내에서만 연산된 후 완전히 휘발되므로 안심하고 질문하셔도 좋습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
