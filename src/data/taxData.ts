import { TaxSchedule, DeductionItem, HometaxDocument, SurveyState, TaxType } from '../types';

// 세무 용어 사전 (마우스 오버 시 간편 설명용 - 이모지 배제, 텍스트와 UI 중심)
export const taxGlossary: Record<string, { term: string; definition: string }> = {
  incomeDeduction: {
    term: "소득공제",
    definition: "세금을 매기는 기준이 되는 과세표준(소득) 자체를 줄여주는 제도입니다. 소득금액이 낮아지는 효과를 내어 최종 부과되는 세금을 줄여줍니다."
  },
  taxDeduction: {
    term: "세액공제",
    definition: "계산 완료된 세금 자체에서 직접 일정 액수를 빼주는 제도입니다. 소득 크기와 관계없이 지출액의 일정 비율을 세금에서 바로 깎아줍니다."
  },
  progressTax: {
    term: "누진세율",
    definition: "소득이 많을수록 더 높은 세율(6%에서 45%까지)을 적용하는 세금 부과 방식입니다. 소득공제가 고소득자에게 더 유리한 구조적인 이유입니다."
  },
  creditCardLimit: {
    term: "신용카드 공제 문턱",
    definition: "총급여의 25%를 초과하여 사용한 금액에 대해서만 카드 공제가 적용됩니다. 문턱을 채우기 전까지는 혜택이 큰 신용카드를 쓰고, 넘긴 후부터 체크카드를 쓰는 것이 유리합니다."
  },
  dependents: {
    term: "인적공제(부양가족)",
    definition: "본인, 배우자 및 생계를 같이하는 부양가족 1인당 연 150만원을 소득에서 공제해주는 대표적인 소득공제 항목입니다."
  },
  monthlyRentDeduction: {
    term: "월세 세액공제",
    definition: "무주택 세대주가 지출한 월세액의 15%에서 17%를 연 1,000만원 한도 내에서 세금에서 직접 감면해 주는 제도입니다."
  },
  pensionSaving: {
    term: "연금계좌 세액공제",
    definition: "연금저축이나 IRP(개인형 퇴직연금)에 납입한 금액의 12%에서 15%를 세액공제해주는 노후비 축적 및 절세 혜택입니다."
  },
  simplifiedService: {
    term: "연말정산 간소화 서비스",
    definition: "국세청 홈택스에서 병원비, 신용카드, 교육비 등 대다수의 공제 증빙 서류를 한 번에 조회하고 다운로드할 수 있는 원스톱 서비스입니다."
  }
};

// 2026년도 기준 주요 세무 일정 (이모지 완전 배제)
export const taxSchedules: TaxSchedule[] = [
  {
    id: 'sched-1',
    title: '연말정산 간소화 서비스 오픈',
    period: '매년 1월 15일 ~ 2월 15일',
    target: '근로소득자 (일반 직장인, 공무원 등)',
    description: '국세청 홈택스에서 전년 한 해 동안의 신용카드, 의료비, 교육비 등 지출 증빙 자료를 일괄 다운로드받는 시기입니다.',
    status: 'completed'
  },
  {
    id: 'sched-2',
    title: '연말정산 서류 제출 및 정산 진행',
    period: '매년 1월 하순 ~ 2월 말',
    target: '근로소득자 (일반 직장인, 공무원 등)',
    description: '회사 또는 소속 기관의 정산 담당 부서에 간소화 자료와 누락 서류를 제출하여 최종 세액 환급/납부를 확정하는 핵심 기간입니다.',
    status: 'completed'
  },
  {
    id: 'sched-3',
    title: '종합소득세 및 지방소득세 확정 신고',
    period: '매년 5월 1일 ~ 5월 31일',
    target: '프리랜서, N잡러, 크리에이터, 종교인, 알바',
    description: '전년도에 발생한 근로, 사업, 기타 소득을 합산하여 종합소득세를 신고하고 정산하는 기간입니다. 알바생 3.3% 환급도 이때 이루어집니다.',
    status: 'active'
  },
  {
    id: 'sched-4',
    title: '종합소득세 기한 후 신고 및 경정청구',
    period: '신고 기한 경과 후 5년 이내 상시',
    target: '모든 세무 납세자',
    description: '연말정산이나 종합소득세 신고 시 깜빡하고 누락한 공제 항목이 있을 경우, 5년 이내에 언제든 정정 신청하여 세금을 돌려받을 수 있습니다.',
    status: 'upcoming'
  }
];

// 홈택스 필수 다운로드 서류 목록 (이모지 완전 배제)
export const hometaxDocuments: HometaxDocument[] = [
  {
    id: 'doc-1',
    name: '연말정산 간소화 자료 PDF',
    category: '기본 공제 증빙',
    howToGet: '홈택스 > 장려금·연말정산 > 연말정산 간소화 > 근로자 소득·세액공제 자료 조회',
    importance: 'essential'
  },
  {
    id: 'doc-2',
    name: '주민등록등본 (가족관계증명서)',
    category: '인적 공제',
    howToGet: '정부24 > 주민등록등본 발급 (주민등록번호 뒤 6자리는 별도 요구가 없는 한 가려두는 것을 권장합니다)',
    importance: 'essential'
  }
];

// 모의 AI 챗봇의 고도화된 한글 답변 지식 베이스 (이모지 완전 배제, 전문 핀테크 스타일)
export interface ChatResponse {
  keywords: string[];
  reply: string;
  suggestedQuestions?: string[];
}

export const chatbotKnowledge: ChatResponse[] = [
  {
    keywords: ['irp', '개인형퇴직연금', '퇴직연금', '연금저축', '개인연금'],
    reply: `[용어 정의: IRP 및 연금저축 계좌]

연금저축과 IRP(개인형 퇴직연금)는 저축하면서 세금도 대폭 환급받을 수 있는 대표적인 세테크 상품입니다.

1. 공제 한도 및 공제 비율
- 연금저축 단독 한도: 연간 최대 600만원
- IRP 합산 한도: 연간 최대 900만원
- 세액공제율:
  * 총급여 5,500만원(종합소득 4,500만원) 이하: 납입액의 15% 세액공제 (900만원 납입 시 135만원 세금 환급)
  * 총급여 5,500만원 초과: 납입액의 12% 세액공제 (900만원 납입 시 108만원 세금 환급)

2. 활용 꿀팁
매년 12월 31일까지만 가입하고 일시금으로 납입해도 당해 연도 세액공제 혜택을 전액 적용받을 수 있습니다. 중도 해지 시 기타소득세(16.5%)가 과세되므로 여유 자금 내에서 운용하는 것이 바람직합니다.`,
    suggestedQuestions: ['연금저축과 IRP 차이점이 뭔가요?', '중도 해지하면 세금 불이익이 크나요?']
  },
  {
    keywords: ['소득공제', '소득공제가무엇인가요', '소득공제뜻'],
    reply: `[용어 정의: 소득공제]

소득공제란 세금을 계산하는 기준이 되는 과세대상 소득금액 자체를 차감해 주는 제도입니다.

- 원리: 소득공제를 적용하면 총소득(과세표준)이 낮아져, 곱해지는 누진세율 구간이 한 단계 내려가거나 총 세액의 기준점 자체가 대폭 낮아집니다.
- 특징: 세율 구간이 높은 고소득자일수록 소득공제를 통한 절세 비율이 기하급수적으로 커지는 특성이 있습니다.
- 대표 항목: 부양가족 인적공제, 신용카드 등 사용금액 공제, 주택청약종합저축 공제, 공무원연금 기여금 공제 등이 이에 해당합니다.`,
    suggestedQuestions: ['소득공제와 세액공제 차이가 뭐죠?', '신용카드 소득공제 한도는 얼마인가요?']
  },
  {
    keywords: ['세액공제', '세액공제뜻', '세액공제가무엇인가요'],
    reply: `[용어 정의: 세액공제]

세액공제란 계산이 완료되어 부과된 최종 산출 세금에서 정해진 금액만큼을 다이렉트로 차감해 주는 제도입니다.

- 원리: 소득의 크기(세율 구간)와 관계없이 본인이 지출한 비용의 특정 비율(예: 12%, 15% 등)을 산출 세금에서 직접 지워줍니다.
- 특징: 소득이 상대적으로 적은 납세자에게 세부담 완화 체감이 매우 큰 합리적인 공제 방식입니다.
- 대표 항목: 월세 세액공제, 연금계좌 세액공제, 보시/기부금 세액공제, 본인 및 자녀 의료비/교육비 세액공제 등이 이에 해당합니다.`,
    suggestedQuestions: ['월세 세액공제율은 몇 퍼센트인가요?', '의료비 세액공제 문턱 기준은?']
  },
  {
    keywords: ['월세', '월세공제', '월세세액공제', '임대차'],
    reply: `[세법 안내: 월세 세액공제 가이드]

무주택 세대주인 근로자와 사업자를 위한 주거 부담 경감 제도입니다.

1. 지원 대상 기준
- 총급여액 8,000만원 이하 무주택 세대주 (또는 세대원)
- 국민주택규모(85제곱미터 이하) 또는 기준시가 4억원 이하 주택 (오피스텔, 고시원 포함)
- 주민등록등본 상 해당 주소지로 전입신고가 완료되어 있어야 함

2. 공제율 및 한도
- 총급여 5,500만원 이하: 월세액의 17% 세액공제
- 총급여 5,500만원 초과 8,000만원 이하: 월세액의 15% 세액공제
- 연간 한도액: 납부한 월세액 중 최대 1,000만원까지 인정 (최대 170만원 세금 환급)

3. 필수 제출 서류 (주민등록번호를 노출할 필요 없이 종류만 구비)
- 임대차계약서 사본
- 월세 이체 증빙 서류 (계좌 이체 내역서, 무통장입금증 등)
- 주민등록등본 (계약서 상 주소지와 일치 여부 확인용)

* 주의: 확정일자가 없더라도 주소지 전입신고만 완료되면 즉시 신청이 가능하며, 집주인의 별도 동의나 승인은 전혀 요구되지 않습니다.`,
    suggestedQuestions: ['전입신고를 안 하면 공제 불가한가요?', '연봉 8000만원 초과 시 월세 공제는?']
  },
  {
    keywords: ['신용카드', '체크카드', '현금영수증', '카드공제', '소비'],
    reply: `[소비 설계: 신용카드 등 사용금액 소득공제]

소비 습관 조율을 통해 절세를 극대화하는 핀테크 전략입니다.

1. 공제 문턱
- 연간 총급여액의 25%를 초과하는 소비 금액에 대해서만 공제가 개시됩니다.
- 연봉이 4,000만원인 경우, 최소 1,000만원을 소비한 이후부터 비로소 공제가 적용됩니다.

2. 수단별 공제율
- 신용카드: 15%
- 체크카드 및 현금영수증: 30%
- 전통시장 및 대중교통 이용액: 40% (2025~2026 한시적으로 최대 80% 상향 적용 가능)

3. 꿀팁 전략
연봉의 25% 문턱에 도달할 때까지는 포인트 적립 등 부가 혜택이 큰 신용카드를 집중 사용하시고, 25% 초과 지점을 지나면서부터는 공제율이 2배 높은 체크카드와 현금영수증을 활용하는 배분이 가장 스마트한 절세법입니다.`,
    suggestedQuestions: ['맞벌이 부부 카드 사용 몰아주기법', '대중교통 공제율이 대폭 올라갔나요?']
  },
  {
    keywords: ['부양가족', '인적공제', '부모님', '자녀', '나이제한', '소득제한'],
    reply: `[인적 공제: 부양가족 기본공제 요건]

생계를 같이 하는 가족 1인당 연 150만원을 소득에서 전액 차감해 주는 매우 든든한 항목입니다.

1. 나이 요건
- 부모님, 시부모님, 장인/장모님: 만 60세 이상 (1966년 이전 출생자)
- 자녀, 입양자: 만 20세 이하 (2006년 이후 출생자)
- 형제자매: 만 20세 이하 또는 만 60세 이상

2. 소득 요건
- 연간 소득금액의 합계액이 100만원 이하 (근로소득만 있을 경우 연간 총급여 500만원 이하)

3. 추가공제 혜택
- 부양가족 중 만 70세 이상인 경우 경로우대 공제(연 100만원)
- 장애인인 경우 장애인 공제(연 200만원, 나이 제한 없음)

* 주의: 동일한 부양가족을 부부 또는 형제자매가 중복으로 공제 신청하면 중복 과세 처분과 가산세가 발생하므로 반드시 한 사람에게만 적용되도록 사전에 합의하셔야 합니다.`,
    suggestedQuestions: ['따로 사는 부모님도 공제에 올릴 수 있나요?', '맞벌이 부부 자녀 공제 설계는 어떻게?']
  },
  {
    keywords: ['프리랜서', '종합소득세', 'N잡러', '크리에이터', '종소세', '3.3'],
    reply: `[세무 가이드: 프리랜서 및 N잡러 종합소득세]

3.3% 원천징수 세액을 돌려받거나 추가 세액을 정산하는 5월 종합소득세 신고 핵심 요약입니다.

1. 장부 기록과 필요경비 처리
프리랜서는 직장인처럼 연말정산 간소화 자료가 연계되지 않는 대신, 업무에 직접 투입된 모든 경비(미팅 식대, 업무 비품 구매비, 출장 교통비, 통신비 등)를 장부(간편장부 또는 복식부기)에 작성해 필요경비로 전액 인정받는 것이 절세의 핵심입니다.

2. 노란우산공제 및 연금계좌 가입
- 노란우산공제: 소득 구간에 따라 연간 최대 500만원 소득공제 (프리랜서 전용 퇴직금 마련 겸 최고 꿀통)
- 개인형 IRP 및 연금저축: 연간 최대 900만원 납입금의 12%~15% 다이렉트 세액공제

3. 3.3% 원천징수 환급
수입 금액이 비교적 적은 경우(연 소득 1,500만원 이하 등), 미리 떼인 3.3% 세금(기납부세액)이 실제 확정 세액보다 크기 때문에 5월 종소세 신고 시 떼였던 세금을 고스란히 전액 환급받는 경우가 대다수입니다.`,
    suggestedQuestions: ['노란우산공제 소득공제 한도', '3.3% 알바 세금 돌려받는 법']
  },
  {
    keywords: ['공무원', '교직원', '공무원연금', '복지포인트'],
    reply: `[세무 가이드: 공무원 및 교직원 특별 정산]

국가공무원, 지방공무원, 사립학교 교직원 등 직군의 세무상 특수성 가이드입니다.

1. 공무원연금 기여금 전액 소득공제
- 공무원연금법, 사립학교교직원연금법 또는 군인연금법에 의해 근로자가 납입한 연간 기여금(기여금 명세상 부담금)은 한도 규정 없이 납입액 전액(100%)을 소득에서 공제합니다. 국세청 간소화 자료에 자동 연동됩니다.

2. 맞춤형 복지포인트 과세 기준
- 공무원 맞춤형 복지제도에 따라 공무원이 배정받는 복지포인트는 대법원 판례 및 세법 해석상 비과세 근로소득에 해당하여 기본 연말정산 총급여액에 산입되지 않습니다. 따라서 별도로 근로소득으로 신고할 필요가 없습니다.

3. 실손의료보험 중복 청구 주의
- 공무원 단체 실손의료보험 혜택을 받은 의료비는 본인이 직접 부담한 금액이 아니므로 본인 연말정산의 의료비 세액공제 대상에서 제외해야 과다 공제로 인한 가산세 추징을 예방할 수 있습니다.`,
    suggestedQuestions: ['공무원 복지포인트로 산 물건도 카드 공제 되나요?', '사립학교 교직원 기여금 공제 기준']
  },
  {
    keywords: ['종교인', '종교인소득', '목사', '신부', '스님'],
    reply: `[세무 가이드: 종교인소득 신고 방식의 선택]

종교활동과 관련하여 종교단체로부터 받는 소득은 종교인의 선택에 따라 세법상 신고 방식이 다원화되어 있습니다.

1. 기타소득(종교인소득) 신고 방식 (추천)
- 소득 구분을 기타소득으로 신고할 경우, 소득세법에 따라 최대 80%의 고율 필요경비를 법정 차감받습니다.
  * 연 소득 2,000만원 이하: 필요경비 80% 인정 (실질 소득 20%에 대해서만 극소의 세금 부과)
  * 연 소득 2,000만원 ~ 4,000만원: 1,600만원 + 2,000만원 초과분의 50%를 경비로 인정
- 소득 자체를 매우 낮추어 과세하므로 납부 세액이 0원에 수렴하거나 매우 작아져 일반적으로 가장 선호되는 방식입니다.

2. 근로소득 신고 방식
- 일반 근로소득과 완전히 동일하게 연말정산을 이행하는 방식입니다.
- 의료비, 교육비, 자녀세액공제 등 근로소득자용 다양한 세액공제 항목을 온전히 적용받고 싶은 경우나 향후 대출 등 신용도 정밀 평가가 요구될 때 유리할 수 있습니다.

3. 세무서 서류 제출 요령
소속 종교단체가 관할 세무서에 "종교인소득 지급명세서"를 제출해 주어야 하며, 종교인 본인은 5월 종합소득세 확정신고 또는 종교단체의 연말정산 방식을 통하여 정산을 완료할 수 있습니다.`,
    suggestedQuestions: ['기타소득과 근로소득 중 어느 쪽이 유리한가요?', '종교인 기부금 공제는 어떻게 받나요?']
  },
  {
    keywords: ['파트타임', '아르바이트', '알바', '일용직', '단기근로'],
    reply: `[세무 가이드: 파트타임 및 아르바이트생 환급]

단기 근로, 아르바이트 활동 시 소중하게 떼였던 3.3% 원천징수 세금이나 일용직 급여 정산 방법입니다.

1. 3.3% 원천징수 알바생 환급 전략
매번 알바비를 수령할 때 원천징수된 3.3% 세금은 임시로 납부된 세금입니다. 5월 종합소득세 신고 시 총 연간 알바 소득이 인적 기본공제 문턱(연 150만원 + 근로소득공제 등)보다 낮다면, 세법상 내야 할 최종 결정 세액은 0원이 되므로 기존에 떼였던 3.3% 세금 전액(100%)을 통장으로 전량 환급받게 됩니다.

2. 일용근로소득 정산 처리
소속 업체에서 일용근로자로 등록하여 하루 일당으로 세금을 정산(일당 15만원까지 소득세 비과세)받으신 분들은 완벽한 분리과세 대상입니다. 5월에 따로 다른 소득과 합산해서 신고할 의무가 전혀 없으며 가장 깨끗하게 소득이 정리됩니다.

3. 근로장려금 획득 연계
아르바이트 소득이라도 국세청에 정확히 소득 신고 내역이 등재되면 가구 소득 요건에 부합할 시 국가가 직접 무상 계좌 송금해 주는 연 최대 330만원 규모의 근로장려금 신청 자격을 확보할 수 있어 절대 놓쳐서는 안 됩니다.`,
    suggestedQuestions: ['알바 3.3% 환급은 언제 들어오나요?', '부모님 밑에 피부양자로 있으면서 알바해도 되나요?']
  }
];

// 기본 매칭 실패 시 사용할 세무 보조 가이드라인 (이모지 배제, 깔끔한 핀테크 스타일)
export const defaultChatReply = `질문하신 내용에 대한 정밀 맞춤 세무 답변을 제공하지 못했습니다.

하지만 아래 키워드를 포함해 질문해주시면 2026년 기준 정확한 자동 설명 지침서가 즉시 활성화됩니다:

- [IRP]: 연금저축보험 및 퇴직연금 통합 세액공제율, 한도 관리법
- [소득공제]: 과세표준을 낮추는 원리 및 신용카드 등 핵심 공제 유형
- [세액공제]: 산출된 최종 세금에서 직접 정액 차감하는 혜택과 공제 대상
- [월세]: 무주택 전입신고 자격을 바탕으로 한 최대 17% 세금 환급 요건
- [신용카드]: 연봉 25% 공제 개시 문턱 돌파를 위한 체크카드 최적 황금 배분율
- [부양가족]: 1인당 연 150만원 부모님, 자녀 인적공제 나이 및 소득 제한 조건
- [프리랜서]: 3.3% 세금 신고 핵심 꿀팁 및 업무용 필요경비 통제 지침
- [공무원]: 연금 기여금 전액 소득 감면 기준 및 복지포인트 비과세 규칙
- [종교인]: 종교인 소득을 기타소득으로 저율 과세 신청하거나 근로소득으로 선택 신고하는 팁
- [파트타임]: 단기 알바생의 기납부세액 3.3% 5월 종합소득세 환급 및 장려금 연동 전략

궁금하신 세무 전문 용어의 핵심 명칭을 정확히 적어서 다시 한번 입력창에 작성해 주세요.`;

// 사용자가 입력한 자유 질문에서 핵심 키워드를 추출하여 알맞은 답변을 매칭하는 로직 (용어 자동 설명 핵심 로직)
export function getChatbotResponse(userMessage: string): { reply: string; suggestions: string[] } {
  const normalizedMessage = userMessage.toLowerCase().replace(/\s+/g, '');
  
  for (const knowledge of chatbotKnowledge) {
    const isMatched = knowledge.keywords.some(keyword => {
      const normalizedKeyword = keyword.toLowerCase().replace(/\s+/g, '');
      return normalizedMessage.includes(normalizedKeyword);
    });
    
    if (isMatched) {
      return {
        reply: knowledge.reply,
        suggestions: knowledge.suggestedQuestions || []
      };
    }
  }
  
  return {
    reply: defaultChatReply,
    suggestions: ['월세 세액공제 조건은?', '신용카드 공제 문턱이 뭐죠?', '공무원 연금 기여금 공제', '종교인 기타소득 신고 혜택']
  };
}

// 설문 기반 세법 진단 로직 함수 (이모지 완전 배제, 다섯 가지 직업군에 따른 조건 분기 탑재)
export function diagnoseTax(answers: SurveyState) {
  const { taxType, income, monthlyRentAmount, checklist } = answers;
  const deductions: DeductionItem[] = [];
  const requiredDocsSet = new Set<string>();

  // 1. 소득 형태(직업군)에 따른 제출 서류 자동 배정 및 주민번호 차단 지침 고지
  if (taxType === 'worker') {
    requiredDocsSet.add('국세청 홈택스 연말정산 간소화 PDF (주민등록번호 가려서 제출 권장)');
    requiredDocsSet.add('주민등록등본 (가족 인적사항 증빙용 - 번호 뒤 6자리 가림 처리)');
  } else if (taxType === 'public') {
    requiredDocsSet.add('국세청 홈택스 연말정산 간소화 PDF');
    requiredDocsSet.add('공무원연금/사학연금 기여금 납입증명서 (간소화 일괄 연동)');
    requiredDocsSet.add('맞춤형 복지포인트 차감/정산 명세서 (비과세 소득 대조원)');
    requiredDocsSet.add('주민등록등본 (주민등록번호 뒷자리 가림 권장)');
  } else if (taxType === 'freelancer') {
    requiredDocsSet.add('종합소득세 신고 안내문 (홈택스 수입 원장 내역 - 주민번호 마스킹 확인)');
    requiredDocsSet.add('3.3% 사업소득 원천징수 영수증 (소득지급명세원)');
    requiredDocsSet.add('사업용 신용카드 거래 전표 내역서 (개인정보 식별값 차단)');
  } else if (taxType === 'religious') {
    requiredDocsSet.add('종교단체 소득지급명세서 (종교인소득 신고 증빙용)');
    requiredDocsSet.add('종교인 기부금 납부 영수증 (소속 종교단체 발행본)');
    requiredDocsSet.add('주민등록등본 (가족관계 확인 증빙용)');
  } else if (taxType === 'parttime') {
    requiredDocsSet.add('3.3% 원천징수 원장 영수증 또는 일용근로소득 지급명세서');
    requiredDocsSet.add('종합소득세 기한후 환급 신청서 (홈택스 서식)');
  } else if (taxType === 'other') {
    requiredDocsSet.add('소득금액증명원 및 수입 원장 증빙 서류 (주민등록번호 마스킹 필수)');
    requiredDocsSet.add('국세청 홈택스 일반 간소화 내역 증서 (주민등록번호 뒷자리 가림 처리 권장)');
    requiredDocsSet.add('주민등록등본 (가족 기본 공제 확인용 - 번호 뒤 6자리 마스킹 처리)');
  }

  let totalEstimatedSavings = 0; // 예상 절세액 합계

  // 평균 소득에 따른 추정 세율 구간 (6%, 15%, 24%, 35%)
  let estimatedTaxRate = 0.15;
  if (income <= 1400) estimatedTaxRate = 0.06;
  else if (income <= 5000) estimatedTaxRate = 0.15;
  else if (income <= 8800) estimatedTaxRate = 0.24;
  else estimatedTaxRate = 0.35;

  // --- 직업군별 특수 공제 항목 정밀 설계 (조건별 분기 로직 강화) ---
  
  // (1) 공무원 / 교직원 특수성 반영
  if (taxType === 'public') {
    // 공무원연금 기여금 공제 (연 소득의 약 9%를 기여금으로 납부하는 평균 산정 적용)
    const annualContribution = Math.round(income * 0.09);
    const pensionSavings = Math.round(annualContribution * estimatedTaxRate * 10000);
    totalEstimatedSavings += pensionSavings;
    
    deductions.push({
      id: 'ded-public-pension',
      category: 'income',
      title: '공무원/사학 연금 기여금 전액 소득공제',
      simplifiedTitle: '연금 기여금 100% 소득 감면',
      description: '공무원연금법 또는 사립학교교직원연금법에 의거하여 강제 납입한 연 기여금 부담금에 대해 세법상 한도 없이 전액 100% 소득공제 혜택이 적용됩니다.',
      tooltip: '국가공무원과 교직원의 노후 설계 자금 마련 부담을 덜어주기 위하여 전액 비과세 및 무제한 한도로 세금을 감면해주는 특혜 조항입니다.',
      estimatedAmount: `약 ${pensionSavings.toLocaleString()}원 절세`,
      hometaxDocument: '공무원연금/사학연금 기여금 납입증명서 (홈택스 자동조회)',
      difficulty: 'easy'
    });

    // 맞춤형 복지포인트 과세 제외 가이드
    deductions.push({
      id: 'ded-public-point',
      category: 'income',
      title: '맞춤형 복지포인트 비과세 근로소득 분류 설계',
      simplifiedTitle: '복지포인트 근로소득 과세 제외',
      description: '소속 지자체 및 중앙정부 기관에서 부여받는 맞춤형 복지포인트는 소득세법 및 대법원 판결에 따라 총급여에 산입되지 않아 완벽한 비과세 혜택으로 귀결됩니다.',
      tooltip: '복지포인트로 결제한 카드 대금 중 실손의료보험 납입액 등이 있는 경우에는 의료비 중복 공제를 배제해야 추후 추징 리스크를 방지할 수 있습니다.',
      estimatedAmount: '비과세 소득 100% 자동 분리 혜택',
      hometaxDocument: '기관 맞춤형 복지포인트 사용 정산 내역표 (주민번호 무관)',
      difficulty: 'easy'
    });
  }

  // (2) 종교인 특수성 반영
  if (taxType === 'religious') {
    // 종교인소득 기타소득 vs 근로소득 양방향 가이드
    const otherIncomeSavings = Math.round(income * 0.6 * estimatedTaxRate * 10000); // 80%~50% 경비율 추정 적용 절세
    totalEstimatedSavings += otherIncomeSavings;

    deductions.push({
      id: 'ded-religious-choice',
      category: 'income',
      title: '종교인소득 과세 구분 최적화 (기타소득 고율 필요경비 신고)',
      simplifiedTitle: '종교인 최대 80% 경비 인정 신고',
      description: '종교인소득을 근로소득이 아닌 기타소득으로 구분하여 신고하는 경우, 법정 필요경비율 최대 80%를 전액 차감받아 과세 소득의 기둥이 혁신적으로 축소됩니다.',
      tooltip: '과세표준 구간 자체를 최하단(6%) 수준으로 완전히 떨어뜨리기 때문에 소득세를 거의 전액 면제받거나 대폭 낮추는 데 가장 강력한 선택지입니다.',
      estimatedAmount: `약 ${otherIncomeSavings.toLocaleString()}원 절세`,
      hometaxDocument: '종교인소득 지급명세서 (소속 종교단체 발행본)',
      difficulty: 'medium'
    });

    // 종교단체 기부금 최적화
    deductions.push({
      id: 'ded-religious-donation',
      category: 'tax',
      title: '소속 종교단체 고유목적 기부금 세액공제 특화',
      simplifiedTitle: '소속 종교단체 기부금 15% 환급',
      description: '종교인 본인이 활동하는 단체에 직접 납입한 헌금, 보시금 등 종교 기부금에 대해 연간 소득 한도 내에서 15%를 직접 세액공제 적용합니다.',
      tooltip: '일반 근로자와 마찬가지로 기부금 영수증을 소속 교단/교파가 발행한 적격 증빙으로 구비하시면 안정적인 감면을 챙길 수 있습니다.',
      estimatedAmount: '납부금액의 15% 직접 세액 차감',
      hometaxDocument: '종교단체 기부금 영수증 및 소속 교단 입증 증빙서 (주민번호 차단)',
      difficulty: 'easy'
    });
  }

  // 2. 인적/가족: 부양가족 유무
  if (checklist.hasDependents) {
    const basicDeductionAmount = 150; // 부양가족 1인 기준 추가
    const basicDeductionSavings = Math.round(basicDeductionAmount * estimatedTaxRate * 10000);
    totalEstimatedSavings += basicDeductionSavings;

    deductions.push({
      id: 'ded-dependents',
      category: 'income',
      title: '부양가족 기본 인적공제 (1인당 150만원)',
      simplifiedTitle: '가족 수만큼 소득 감면',
      description: '본인을 제외하고 소득금액 100만원 이하이며 연령 조건(만 60세 이상 또는 만 20세 이하)에 부합하는 동거 부양가족에 대해 소득공제를 지원합니다.',
      tooltip: taxGlossary.dependents.definition,
      estimatedAmount: `약 ${basicDeductionSavings.toLocaleString()}원 절세`,
      hometaxDocument: '주민등록등본 또는 가족관계증명서 (주민등록번호 뒤 6자리는 별도 지침이 없는 한 가리거나 숨긴 채 제출하세요)',
      difficulty: 'easy'
    });
    requiredDocsSet.add('주민등록등본 (부양가족 인적확인용 - 주민번호 뒷자리 숨김 권장)');
  }

  // 3. 인적/가족: 맞벌이 여부
  if (checklist.isDoubleIncome) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 250000;
      totalEstimatedSavings += savings;
      deductions.push({
        id: 'ded-double-income',
        category: 'tax',
        title: '맞벌이 부부 카드/의료비 교차 최적 배분 설계',
        simplifiedTitle: '부부 소득별 공제 몰아주기',
        description: '부부 중 소득이 낮은 배우자 쪽으로 의료비(총급여 3% 초과 문턱)를 통합 배분하고, 세율이 높은 고소득 배우자 쪽으로 인적공제를 몰아주어 가구 전체 합산 절세율을 극대화합니다.',
        tooltip: '소득 격차가 존재하는 부부간에는 세법상 누진세 차이로 인해 공제 수령 대상을 다변화하는 핀테크 설계가 절대적 우위를 가집니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '부부간 연말정산 간소화 자료 소득 대조표 (개인 식별정보 차단)',
        difficulty: 'medium'
      });
    } else {
      const savings = 150000;
      totalEstimatedSavings += savings;
      deductions.push({
        id: 'ded-double-income-free',
        category: 'tax',
        title: '종합소득세 과세표준 부부 분할 분배',
        simplifiedTitle: '종소세 과세표준 최적 배분',
        description: '부부가 공동으로 사업 및 소득 활동을 수행하는 경우, 과세표준 구간이 한 단계 높은 고소득 배우자 방향으로 인적 부양 공제를 우선 연동시켜 종합소득 환급 수준을 높입니다.',
        tooltip: '소득세율이 상이할 때 가장 고소율을 납부하는 쪽으로 세법상 소득 차감을 집중시키는 전략적 배정 기법입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
        hometaxDocument: '배우자 소득금액증명원 및 가족관계증명서 (식별정보 마스킹)',
        difficulty: 'medium'
      });
    }
  }

  // 4. 인적/가족: 한부모/경로우대/장애인 공제
  if (checklist.isSpecialDeduction) {
    const specialAmount = 150; 
    const specialSavings = Math.round(specialAmount * estimatedTaxRate * 10000);
    totalEstimatedSavings += specialSavings;

    deductions.push({
      id: 'ded-special',
      category: 'income',
      title: '인적 추가 특별공제 (한부모·경로우대·장애인)',
      simplifiedTitle: '가구 취약 환경 추가 공제',
      description: '부양가족 중 만 70세 이상 경로우대자, 장애인, 혹은 본인이 세법상 한부모 요건을 달성할 시, 기본공제 외에 추가로 인당 최대 200만원을 추가 소득 감면해 드립니다.',
      tooltip: '취약 가구 및 가족 부양 책임자를 세제 측면에서 특별 배려하는 제도로서 공제 효과가 매우 큰 필수 점검 요인입니다.',
      estimatedAmount: `약 ${specialSavings.toLocaleString()}원 절세`,
      hometaxDocument: '장애인 증명서 또는 국가유공자 확인서, 한부모가족증명서 (주민번호 차단)',
      difficulty: 'medium'
    });
    requiredDocsSet.add('장애인증명서 또는 경로우대/한부모가족 입증 서류 (개인정보 식별값 마스킹)');
  }

  // 5. 주거 형태: 월세 세액공제 및 주거 비용
  if (checklist.hasMonthlyRent && monthlyRentAmount > 0) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      if (income <= 8000) {
        const rate = income <= 5500 ? 0.17 : 0.15;
        const rentYearly = Math.min(monthlyRentAmount * 12, 1000); 
        const rentSavings = Math.round(rentYearly * rate * 10000);
        totalEstimatedSavings += rentSavings;

        deductions.push({
          id: 'ded-monthly-rent',
          category: 'tax',
          title: `무주택 월세 세액공제 (환급율 ${rate * 100}%)`,
          simplifiedTitle: '매달 내는 월세 세금 감면',
          description: `연봉 8,000만원 이하 무주택 세대주로서, 지출한 연 최대 1,000만원 월세 금액 중 ${rate * 100}%에 대한 고액 세액공제를 산정받아 환급을 챙깁니다.`,
          tooltip: taxGlossary.monthlyRentDeduction.definition,
          estimatedAmount: `약 ${rentSavings.toLocaleString()}원 환급 효과`,
          hometaxDocument: '임대차계약서 사본, 월세 납입 계좌이체영수증, 주민등록등본 (주민번호 뒷자리 일절 기입 없이 종류만 구비)',
          difficulty: 'medium'
        });
        requiredDocsSet.add('임대차계약서 사본 및 이체확인증 (월세 증빙용 - 주민등록번호 가려도 무방)');
      } else {
        const savings = 150000;
        totalEstimatedSavings += savings;
        deductions.push({
          id: 'ded-monthly-rent-limit',
          category: 'income',
          title: '월세 주택임차료 현금영수증 소득공제 (소득 요건 초과 근로자용)',
          simplifiedTitle: '월세 납입금 현금영수증 공제',
          description: '연 소득이 8,000만원을 상회하여 세액공제 지원이 불가능할지라도, 홈택스에 임차 계약서를 연동 신청해 매달 월세 현금영수증을 발급받으면 30% 신용카드 소득공제로 대체 우회 수령할 수 있습니다.',
          tooltip: '소득 규모를 이유로 혜택이 단절되지 않도록 설계된 세법상의 카드 통합 대체 혜택입니다.',
          estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
          hometaxDocument: '국세청 홈택스 주택임차료 현금영수증 발급 신청 이력 (주민번호 미필수)',
          difficulty: 'medium'
        });
        requiredDocsSet.add('임대차계약서 사본 및 무통장입금 영수증 (홈택스 자진 신청용)');
      }
    } else {
      // 프리랜서 / 종교인 / 크리에이터 / 아르바이트생
      const savings = Math.round(monthlyRentAmount * 12 * 0.3 * estimatedTaxRate * 10000); 
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-monthly-rent-business',
        category: 'income',
        title: '재택 겸 업무용 작업장 주택 월세 필요경비 인정 산입',
        simplifiedTitle: '월세의 사업 기장 경비 처리',
        description: '비직장인 소득자는 주거지 내 업무용 작업 구역(홈스튜디오, 개발 공간 등)에 투입된 월세의 일부 비율(약 30%선)을 종합소득세 세무 기장 장부상 임차료 필요경비로 적용해 소득세를 차감합니다.',
        tooltip: '실제로 일러스트 작업, 영상 기획, 프리랜싱 업무 공간으로 주택의 일부분을 상시 사용하는 경우 사업 목적 경비로 합리적 인정을 이끌어내는 핵심 테크닉입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
        hometaxDocument: '임대차계약서 사본, 월세 납입 확인 영수증',
        difficulty: 'medium'
      });
      requiredDocsSet.add('임대차계약서 사본 및 이체확인증 (월세 경비처리용)');
    }
  }

  // 6. 주거 형태: 전세자금대출 유무
  if (checklist.hasJeonseLoan) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const deductionAmount = 300; 
      const savings = Math.round(deductionAmount * estimatedTaxRate * 10000);
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-jeonse-loan',
        category: 'income',
        title: '주택임차차입금 원리금 상환액 소득공제 (40% 감면)',
        simplifiedTitle: '전세 대출 원리금 상환 공제',
        description: '무주택 근로자가 전세 보증금 마련 목적 대출을 갚아나가는 경우, 연간 상환한 원금과 이자 금액의 40%(연 400만원 한도)를 전액 소득에서 공제 차감합니다.',
        tooltip: '국민 주거 안정 기여 목적으로 원리금 상환으로 빠진 가계 자금의 세부담을 정부에서 보조해 주는 든든한 항목입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '주택임차자금 원리금 상환 증명서 (금융기관 발행 및 홈택스 조회)',
        difficulty: 'easy'
      });
      requiredDocsSet.add('주택임차차입금 원리금 상환 증명서 (가입 은행 영업점 발급 - 뒷번호 마스킹)');
    } else {
      deductions.push({
        id: 'ded-jeonse-loan-free',
        category: 'income',
        title: '프리랜서 주택 임차 대출 세무 특성 가이드',
        simplifiedTitle: '프리랜서 주담대 이자 대처',
        description: '일반 직장인 전용인 원리금 소득공제는 종합소득세에서 다이렉트 적용되지는 않습니다. 그러나 별도의 사업자등록을 완료하고 영위하는 사업장의 전세자금 대출 이자비용 등은 이자비용 필요경비 산정이 정당하게 가능합니다.',
        tooltip: '가계용 주택대출과 사업자용 시설임대 대출 간의 세법상의 구분을 통해 적절히 기장하여 신고하셔야 합니다.',
        estimatedAmount: '사업장 임차 대출의 경우 이자비용 경비 기재 검토',
        hometaxDocument: '대출 이자 납입 영수증 및 소득 금액 입증 자료',
        difficulty: 'hard'
      });
    }
  }

  // 7. 주거 형태: 주택청약 저축 여부
  if (checklist.hasHousingSubscription) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const depositAmount = 240; 
      const savings = Math.round(depositAmount * 0.4 * estimatedTaxRate * 10000);
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-housing-sub',
        category: 'income',
        title: '주택청약종합저축 정기 납입 소득공제 (40% 지원)',
        simplifiedTitle: '주택청약 납입금 세금 환급',
        description: '연봉 8,000만원 이하 무주택 세대주 근로자가 청약 저축통장에 예치한 연간 납입금액의 40%를 연 300만원 최고 한도로 공제 혜택 부여합니다.',
        tooltip: '성실히 내 집 마련을 꿈꾸는 서민 무주택자를 장려하기 위하여 설계된 법정 소득공제 고정 특혜입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '주택청약 납입증명서 (가입한 시중은행에서 모바일 및 영업점 발급)',
        difficulty: 'easy'
      });
      requiredDocsSet.add('주택청약 납입 증명서 (은행 영업점 또는 앱에서 무주택 세대주 사전 승인 등록 필히 진행)');
    } else {
      deductions.push({
        id: 'ded-housing-sub-free',
        category: 'income',
        title: '종합소득세 주택청약 연계 세무 주의보',
        simplifiedTitle: '비직장인 주택청약 세무 규제',
        description: '주택청약저축 감면은 근로소득자 전용 법정 항목으로 프리랜서 및 일반 종합소득세 납세자는 공제되지 않습니다. 단, 나중에 이직 등으로 직장에 연동될 시점을 대비해 무주택 확인 등록을 은행에 미리 설정해 두는 것은 추천합니다.',
        tooltip: '은행에 무주택 확인서를 발급 등록해 두면 추후 근로소득이 개시되는 즉시 자동으로 청약 소득공제가 소급 연계됩니다.',
        estimatedAmount: '무주택 세대원 등록 선행 설정 권장',
        hometaxDocument: '지정 주거래은행 전산 무주택 확인원 등록원',
        difficulty: 'easy'
      });
    }
  }

  // 8. 주거 형태: 내 집 마련 (장기주택저당차입금)
  if (checklist.hasHomeLoan) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 550000;
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-home-loan',
        category: 'income',
        title: '장기주택저당차입금 이자상환액 100% 한도 소득공제 (주택담보대출)',
        simplifiedTitle: '주담대 이자 납입 전액 공제',
        description: '무주택 또는 1주택 세대주인 근로자가 기준시가 6억원 이하 저가 주택을 확보하기 위해 은행에 매달 납입 중인 주택담보대출 장기 이자 비용을 전액 소득 감면해 줍니다.',
        tooltip: '이자 납부로 인한 가계의 유동성 한계를 국가에서 직접 세금 삭감을 통해 전폭적으로 지원해 주는 아주 강력한 주거 복지 혜택입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '장기주택저당차입금 이자상환증명서 (가입 금융지주사 홈체크 확인원)',
        difficulty: 'easy'
      });
      requiredDocsSet.add('장기주택저당차입금 이자상환 증명서 (대출을 실행한 금융기관 발급 - 주민번호 마스킹)');
    } else {
      deductions.push({
        id: 'ded-home-loan-free',
        category: 'income',
        title: '자가 거주용 대출 주택 종합소득세 비용 인정 경고',
        simplifiedTitle: '자가 주택 담보 이자 대처',
        description: '실거주 주거 목적의 주담대 이자는 종합소득세의 사적 성격 비용으로 기장이 불인정되는 것이 세법 원칙입니다. 다만 해당 거주지가 정식 사업자 등록된 자택 겸 업무용 오피스 공간이라면 일련의 안분 기입이 일부 가능할 수 있습니다.',
        tooltip: '세무대리인과 실질적 업무 활용 면적을 정확히 설계한 후 소득세 기장에 반영하시는 것을 적극적으로 권유합니다.',
        estimatedAmount: '별도 세무 기장 정산 검토 권유',
        hometaxDocument: '사업 유관 임차 명세 및 부채 증명계약서 (주민번호 가림)',
        difficulty: 'hard'
      });
    }
  }

  // 9. 소비/지출: 대중교통 이용 비중 높음
  if (checklist.highTransitUse) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 60000;
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-high-transit',
        category: 'income',
        title: '대중교통 교통카드 사용금액 특별 추가 소득공제 (최대 80% 적용)',
        simplifiedTitle: '대중교통 사용액 고율 특별 공제',
        description: '지하철, 버스, KTX 및 SRT 등 철도 탑승 교통 대금 결제액에 대하여 일반 카드 이용 비율의 수 배에 해당하는 공제율을 적용하여 최종 세금을 낮춥니다.',
        tooltip: '서민 가계 교통 복지 증진 차원에서 임시 상향 조율된 특별 소득 감면 카드 공제 한도 가속 요소입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '연말정산 간소화 서비스 (대중교통 가맹점 내역 자동 취합 전송)',
        difficulty: 'easy'
      });
    } else {
      const savings = Math.round(50 * estimatedTaxRate * 10000); 
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-high-transit-free',
        category: 'income',
        title: '업무상 여비교통비 경비 처리 (미팅 출장용 버스/KTX 교통 전표)',
        simplifiedTitle: '출장용 KTX/교통비 경비 기장',
        description: '프리랜서 및 N잡러의 외주 미팅 참석, 콘텐츠 현장 답사 등에 사용한 대중교통, 철도 예매 전표 및 주유 유류비 등은 소득세 신고 시 고유 영수증을 전액 여비교통비 항목으로 장부 경비처리 할 수 있습니다.',
        tooltip: '비즈니스에 밀착 수반되는 출장과 이동 경비는 모두 세무상 적법하게 인정받아 소득 총액을 깎아냅니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
        hometaxDocument: '사업용 등록 카드 매출 명세원 및 이메일 영수증 캡처본',
        difficulty: 'easy'
      });
    }
  }

  // 10. 소비/지출: 전통시장 자주 이용
  if (checklist.frequentMarketUse) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 80000;
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-frequent-market',
        category: 'income',
        title: '전통시장 가맹 영수증 추가 소득공제 (최대 80% 가산)',
        simplifiedTitle: '전통시장 가맹 상점 가산 공제',
        description: '온누리상품권 지정 가맹 상점, 골목상권 및 재래시장 점포에서 사용한 카드 결제액에 대해 최고 80% 고유 특별 공제를 배정합니다.',
        tooltip: '지역 내수 소상공인 장려 목적으로 직장인의 대형마트 이용 대비 수 배 규모의 절세 보너스가 축적되는 이로운 지출 관리법입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '연말정산 간소화 및 온누리상품권 사용 명세 (자동 연계)',
        difficulty: 'easy'
      });
    } else {
      const savings = 60000;
      totalEstimatedSavings += savings;
      deductions.push({
        id: 'ded-frequent-market-free',
        category: 'income',
        title: '전통시장 구매 비품 및 거래처 답례품의 경비(소모품비/접대비) 기장',
        simplifiedTitle: '시장 장보기 비용 경비 산입',
        description: '업무실에서 활용할 다과 세트나 비품, 외주 파트너 선물 등을 전통시장에서 사업자 현금영수증을 통해 구매 시 복리후생비 및 소모품비 세무 비용 처리가 가뿐하게 성립됩니다.',
        tooltip: '국세청에 등록한 사업자 지출증빙용 번호(핸드폰 혹은 사업자 번호)로 발행받은 영수증은 완벽한 종소세 경비 기둥이 됩니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
        hometaxDocument: '소기업소상공인 전용 지출증빙 현금영수증 발급원 (주민번호 무관)',
        difficulty: 'medium'
      });
    }
  }

  // 11. 소비/지출: 올해 병원비 지출이 많았음
  if (checklist.highMedicalExpense) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 220000;
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-high-medical',
        category: 'tax',
        title: '의료비 통합 특별 세액공제 (15% 직접 환급)',
        simplifiedTitle: '총급여 3% 문턱 초과 의료비 세액공제',
        description: '한 해 동안 지출한 본인 및 부양 가족의 병의원 치료, 의약품 구입비가 총급여의 3% 문턱을 넘는 경우 그 초과 사용 금액의 15%를 직접 세액에서 삭감해 환급해 줍니다.',
        tooltip: '라식/라섹 등 시력 교정비, 안경 및 콘택트렌즈 구입비(인당 최대 50만원 한도)도 의료비 세액공제에 완벽하게 누적 가능합니다. 실손실비보험금 수령액은 세법에 의해 필히 차감하셔야 불이익이 없습니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '국세청 간소화 의료비 상세 출력 명세 PDF (뒷번호 마스킹)',
        difficulty: 'medium'
      });
      requiredDocsSet.add('안경 및 시력교정 렌즈 구입비 영수증 (안경원에서 세무 소득공제용으로 직접 수령하여 제출 - 뒷번호 차단)');
    } else {
      deductions.push({
        id: 'ded-high-medical-free',
        category: 'tax',
        title: '프리랜서 의료비 세액공제 불인정 시 부부간 우회 정산',
        simplifiedTitle: '비직장인 의료비 세법 대처 요령',
        description: '의료비 특별 세액공제는 직장인(근로자)의 고유한 권한이므로 프리랜서와 일반 사업자는 종합소득세 신고 시 직접 의료비 공제를 받지 못합니다. 이 경우 가구 내 직장인 배우자가 있다면 병원비 결제를 직장인 카드로 일임시켜 그쪽에서 인적 및 의료비 공제를 일괄 수령하는 것이 가장 합리적인 가계 대처 전략입니다.',
        tooltip: '의료비는 인적공제를 본인이 받지 않는 타 근로가족 구성원이 지출하여 정산받아도 완벽히 인정되는 독특한 세법 성질이 있습니다.',
        estimatedAmount: '직장인 배우자 연계 시 고액 의료비 정산 획득 가능',
        hometaxDocument: '직장가족 연계 의료비 일괄 전산 취합 정보 (주민번호 무관)',
        difficulty: 'medium'
      });
    }
  }

  // 12. 소비/지출: 기부금 영수증 있음
  if (checklist.hasDonationReceipt) {
    const savings = 90000;
    totalEstimatedSavings += savings;

    deductions.push({
      id: 'ded-donation',
      category: 'tax',
      title: '공익 법정·지정단체 및 종교단체 기부금 세액공제 (15% 감면)',
      simplifiedTitle: '기부 영수증 결제금액 15% 환급',
      description: '사단법인, NGO, 재단 및 종교단체(교회, 절 등)에 작년에 기부한 지정/공익 기부 전표에 대해 15% 비율을 고정하여 세액공제 산출합니다.',
      tooltip: '기부 활성화를 위해 세법에 명문화된 유익한 정산 보상입니다. 연말정산 간소화에 연계되지 않은 자발적 헌금이나 사찰 기부는 해당 기관에 꼭 기부 명세를 떼야 합니다.',
      estimatedAmount: `약 ${savings.toLocaleString()}원 절세 효과`,
      hometaxDocument: '기부단체 발행 기부금 영수증 및 고유 사업자등록 확인 서류 (주민번호 마스킹)',
      difficulty: 'easy'
    });
    requiredDocsSet.add('기부 단체 발행 기부금 영수증 및 기부금 명세 증서 (주민등록번호 앞자리만 입력된 기부처 제출본 권장)');
  }

  // 13. 자기개발/기타: 학자금 대출 상환 중
  if (checklist.repayingStudentLoan) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 180000;
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-student-loan',
        category: 'tax',
        title: '근로자 학자금 대출 원리금 상환액 세액공제 (15% 환급)',
        simplifiedTitle: '학자금 대출 이자 및 납입금 공제',
        description: '본인이 취업 후 정기적으로 갚아나가고 있는 한국장학재단 등의 대학/대학원 학자금 대출 원금과 이자 상환 총액의 15%를 세액공제합니다.',
        tooltip: '사회초년생의 자립 및 배움 대출 장기 부채 스트레스를 완화하기 위해 소득 감면 형태로 직접 현금성 환급을 채워주는 청년 복지 우대 세법입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '한국장학재단 발행 학자금 대출 상환 증명계약서 (홈택스 자동 연계)',
        difficulty: 'easy'
      });
      requiredDocsSet.add('한국장학재단 학자금 대출 상환 증명원 (장학재단 전산 발급 - 주민번호 차단)');
    } else {
      deductions.push({
        id: 'ded-student-loan-free',
        category: 'tax',
        title: '프리랜서 본인 학자금 상환 세법상 예외 조율 및 대처',
        simplifiedTitle: '프리랜서 학자금 소득세 특성',
        description: '종합소득세에서는 본인의 정규 대학 학자금 상환 대금을 세액공제해주지 못합니다. 다만, 프리랜서 고유 업무 능력 확보에 귀속되는 컴퓨터 아카데미, 특수 디자인 실무 학원 지출비 등은 고용 훈련 관련 필요경비로 반영이 성립합니다.',
        tooltip: '업무 성격과 완벽히 얽혀 있는 실질적 사설 교육 수수료는 직무 유지용 사업 소모 비용으로 정당하게 장부에 연동하는 것이 지름길입니다.',
        estimatedAmount: '업무 관련 학원 수강증의 사업비 대체 권유',
        hometaxDocument: '전문 실무 기술 훈련 영수증 및 교육 수령증',
        difficulty: 'medium'
      });
    }
  }

  // 14. 자기개발/기타: 대학원 등록금 지출
  if (checklist.hasGraduateSchoolExpense) {
    if (taxType === 'worker' || taxType === 'public' || taxType === 'other') {
      const savings = 750000;
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-graduate-edu',
        category: 'tax',
        title: '근로자 본인 배움 대학원 등록금 한도 무제한 15% 특별 세액공제',
        simplifiedTitle: '본인 대학원 등록금 100% 한도 적용 15% 환급',
        description: '근로자인 본인의 직무 성장을 위해 투입된 대학원 석사/박사 등록금에 대해 년 한도 규정 없이 전액 15%를 산출하여 세액에서 제해 드립니다.',
        tooltip: '자녀 교육비 공제는 일정 한도가 있으나, 자기개발을 실천하는 근로자 본인 대상 대학원 학비는 전액 무제한으로 국가가 강력히 후원하는 세테크 항목입니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
        hometaxDocument: '해당 대학원 수납과 발행 교육비 납입 영수증 (개인 정보 가림 처리)',
        difficulty: 'easy'
      });
      requiredDocsSet.add('대학원 등록금 납입 영수증 (출신 대학원 행정처 발급 - 주민번호 마스킹)');
    } else {
      const savings = Math.round(500 * estimatedTaxRate * 10000); 
      totalEstimatedSavings += savings;

      deductions.push({
        id: 'ded-graduate-edu-free',
        category: 'income',
        title: '프리랜서 고유 학과 대학원의 연구개발비/도서인쇄비 필요경비 산입 기장',
        simplifiedTitle: '프리랜서 대학원 등록금 사업 경비화',
        description: '종소세 세액공제는 불가하나, 본인이 영위하는 프리랜서 사업 성격과 100% 밀접 연계된 특수 대학원(예: 미디어 마케팅, IT 공학 대학원 등) 등록비는 기술력 유지/발전을 위한 연구개발 소득 경비로 장부에 올릴 수 있습니다.',
        tooltip: '실제 수행 중인 수주 사업 계약서 및 연관 직무를 입증하면, 사적 가계 비용이 아닌 사업체의 무형 개발 지출로 정식 기재가 수월해집니다.',
        estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
        hometaxDocument: '대학원 등록 수납 영수증 및 직무 연관 계약서 사본 (주민번호 가림)',
        difficulty: 'hard'
      });
    }
  }

  // 15. 자기개발/기타: 개인연금저축/IRP 계좌 보유
  if (checklist.hasPensionAccount) {
    const pensionDeposit = 600; 
    const rate = income <= 5500 ? 0.15 : 0.12;
    const savings = Math.round(pensionDeposit * rate * 10000);
    totalEstimatedSavings += savings;

    deductions.push({
      id: 'ded-pension-saving',
      category: 'tax',
      title: `연금저축 및 개인형 IRP 통합 저축 세액공제 (공제율 ${rate * 100}%)`,
      simplifiedTitle: '연금계좌/IRP 정기 납입 세금 환급',
      description: '노후 목돈 마련과 동시에 연 최대 900만원 저축금 한도 한도 내에서 최고 15% 다이렉트 세액공제를 산정받아 환급받는 연말 최고 마스터 꿀템입니다.',
      tooltip: taxGlossary.pensionSaving.definition,
      estimatedAmount: `약 ${savings.toLocaleString()}원 환급 효과`,
      hometaxDocument: '연금저축 및 퇴직연금 납입영수증 (홈택스 정밀 일괄 자동 연계)',
      difficulty: 'easy'
    });
  }

  // --- 직업군별 필수 추천 추가 가이드 (체크 여부와 관계없이 항상 하단 노출하여 정밀 지침 제공) ---
  if (taxType === 'freelancer') {
    const yellowUmbrellaLimit = income <= 4000 ? 500 : income <= 10000 ? 300 : 200;
    const savings = Math.round(yellowUmbrellaLimit * estimatedTaxRate * 10000);
    totalEstimatedSavings += savings;

    deductions.push({
      id: 'default-yellow-umbrella',
      category: 'income',
      title: `[프리랜서 추천] 노란우산공제 납입 특별 소득공제 (최대 ${yellowUmbrellaLimit}만원 공제)`,
      simplifiedTitle: '프리랜서 소득 공제 1위 필수 가입',
      description: '중소기업중앙회 주관 소상공인 공제제도로, 소득 수준에 따라 최대로 연간 500만원까지 장부 기재 시 종합소득세 과세표준에서 선차감 삭감해 주는 탁월한 절세 꿀템입니다.',
      tooltip: '프리랜서의 실질 퇴직 퇴직금 마련 지원과 당해 년도 소득 세법 공제를 단일 계좌로 한꺼번에 보장받는 최우선 가입 대상 상품입니다.',
      estimatedAmount: `약 ${savings.toLocaleString()}원 절세`,
      hometaxDocument: '노란우산공제회 납입 확인원 (홈택스 자동 연동)',
      difficulty: 'easy'
    });
    requiredDocsSet.add('노란우산공제 납입 확인 증빙서 (인터넷 간편 신청 발급 - 주민번호 차단)');

    deductions.push({
      id: 'default-freelancer-expense',
      category: 'income',
      title: '사업 목적 고유 필요경비 정교한 장부 기장 (통신비·기기·거래처 축조의금)',
      simplifiedTitle: '프리랜서 사업비 경비 극대화',
      description: '업무상 미팅 통신 스마트폰 요금, 콘텐츠 제작을 위한 비품 수집비, 비즈니스 협업 파트너 경조사 비용(모바일 청첩장 증빙 시 1건당 20만원 한도 무증빙 처리) 등을 철저히 경비 대장에 취합해 기입합니다.',
      tooltip: '가계용 단순 현금 지출과 사업을 위해 파생된 합목적적 지출을 분리하여 정량 증명하면 5월 소득세를 압도적으로 줄일 수 있습니다.',
      estimatedAmount: '경비 기재 내역서 축적 규모에 맞춰 수십만 원 이상 추가 환급',
      hometaxDocument: '거래 증빙 등록 신용카드 명세 및 모바일 청첩장 사본',
      difficulty: 'medium'
    });
  }

  if (taxType === 'parttime') {
    const refundSavings = 180000; 
    totalEstimatedSavings += refundSavings;

    deductions.push({
      id: 'default-parttime-refund',
      category: 'tax',
      title: '단기 근로 수령 시 선 차감된 3.3% 기납부세액 종합소득세 환급',
      simplifiedTitle: '3.3% 알바 세금 전액 환급 청구',
      description: '아르바이트 시 사업주가 매수 급여에서 공제한 3.3% 세금은 당해 소득이 종합소득세 과세표준 최저선 이하인 경우, 5월 정식 신고를 통하여 전액 돌려받는 보너스입니다.',
      tooltip: '원천지에서 미리 국가에 선납해둔 보증금 성격의 세금을 "내 실제 년 소득이 인적 기본공제 문턱보다 현저히 낮으니 도로 돌려달라"고 국가에 기한후 청구하는 아르바이트생의 확실한 권리입니다.',
      estimatedAmount: `약 ${refundSavings.toLocaleString()}원 전량 환급 혜택`,
      hometaxDocument: '원천징수 의무자 제출 세무 명세 확인서 (홈택스 전산 자동조회)',
      difficulty: 'easy'
    });

    deductions.push({
      id: 'default-parttime-grant',
      category: 'tax',
      title: '국가 지원 무상 현금성 복지 근로장려금 및 자녀장려금 신청 조건 확보',
      simplifiedTitle: '근로장려금 가구 최대 330만원 수령',
      description: '단기 소득일지라도 5월에 정확하게 소득 데이터를 등재 완료하면 가구 재산 및 연소득 요건에 부합 시, 세무서에서 신청 가구 계좌로 직접 현금을 꽂아주는 강력한 복지성 지원 혜택 자격을 보유하게 됩니다.',
      tooltip: '세금을 깎아 주는 감면 제도를 초월하여 실질 근로 가구를 적극적으로 무상 지원하는 핀테크 복지 제도입니다.',
      estimatedAmount: '소득 및 재산 환경 충족 시 매년 정기 현금 무상 혜택',
      hometaxDocument: '소득금액증명원 및 소형 가구 자산 환경 기준 대조서',
      difficulty: 'easy'
    });
  }

  // --- 기타 사용자 체크박스 전용 맞춤 피드백 ---
  if (checklist.hasOtherHousingAndFamily) {
    deductions.push({
      id: 'ded-other-housing-family',
      category: 'income',
      title: '[기타 설계] 개별 부양 가족 자격 및 세대주 요건 개정 소급 검토',
      simplifiedTitle: '가족 및 세대주 예외 자격 증명',
      description: '주거 상황이 규격화되어 있지 않더라도 실질적 생계를 같이하는 인적 범위(장인/장모, 사실혼 배제 및 실질 부양 형제자매) 요건을 맞추거나 세무서에 입증 서류를 별도 개정 접수하면 기본인적공제가 정상 반영될 수 있습니다.',
      tooltip: '세대주가 아니더라도 배우자가 없는 여성 가장으로서 종합소득금액 3천만원 이하 시 부녀자 공제(50만원)를 추가로 받거나, 한부모 요건 충족 시 한부모 추가공제(100만원)를 우회 매칭할 수 있습니다.',
      estimatedAmount: '자격 입증에 따라 연간 50만원 ~ 150만원 상당 추가 소득 감면 가능',
      hometaxDocument: '주민등록등본 및 생계 유지 입증 소득 명세 (주민번호 마스킹)',
      difficulty: 'medium'
    });
  }

  if (checklist.hasOtherSpending) {
    const generalCultureSavings = 90000;
    totalEstimatedSavings += generalCultureSavings;
    deductions.push({
      id: 'ded-other-spending',
      category: 'income',
      title: '[기타 소비] 문화비(도서·공연·박물관) 및 직무 비품 지출 카드공제 극대화',
      simplifiedTitle: '도서·공연 등 문화비 특별 소득공제',
      description: '총급여 7,000만원 이하인 경우 책 구매, 연극/공연 관람, 박물관/미술관 입장 등에 결제한 카드 대금에 대해 일반 신용카드(15%)의 2배가 넘는 30% 특별 공제율을 부여받습니다.',
      tooltip: '또한 직무를 유지하는 데 실질적으로 투입되는 전공 소모품비나 경조사 비용 등 영수증(청첩장 등)을 성실히 준비하시면 필요경비 산입율이 비약적으로 상승합니다.',
      estimatedAmount: `약 ${generalCultureSavings.toLocaleString()}원 절세 효과`,
      hometaxDocument: '카드사 문화비 소득공제 대상자 거래내역서 (주민번호 무관)',
      difficulty: 'easy'
    });
  }

  if (checklist.hasOtherFuturePrep) {
    const prepSavings = 120000;
    totalEstimatedSavings += prepSavings;
    deductions.push({
      id: 'ded-other-future-prep',
      category: 'tax',
      title: '[기타 저축] 소기업 소상공인 공제 및 청년 우대형 청약자산 이자 비과세 가이드',
      simplifiedTitle: '청년/소기업 우대형 비과세 저축 혜택',
      description: '근로자나 프리랜서가 정부 지원 청년 도약계좌, 청년우대형 청약통장을 개설할 시 발생하는 저축 이자 소득에 대해 15.4% 세금을 전액 감면받는 비과세 혜택이 장착됩니다.',
      tooltip: '일반적인 시중 은행 저축과 달리 이자 수입 전액이 국세청 과세 대상에서 제외되므로 최종적인 수령액 격차가 크게 벌어집니다.',
      estimatedAmount: `약 ${prepSavings.toLocaleString()}원 비과세 감면 이점`,
      hometaxDocument: '비과세 저축 가입 사실 확인원 및 원천징수 면제계약서',
      difficulty: 'easy'
    });
  }

  if (taxType === 'other') {
    const genericSavings = 100000;
    totalEstimatedSavings += genericSavings;
    deductions.push({
      id: 'default-other-guideline',
      category: 'income',
      title: '[기타 소득자 추천] 소득공제 및 기한 후 신고 경정청구 활용',
      simplifiedTitle: '기타 소득자 경정청구 활용 가이드',
      description: '정식 직장인이나 고정 프리랜서 외에 기타 특수 형태 소득이 존재하시는 경우, 연말에 정산을 받지 못했더라도 5년 이내에 홈택스 경정청구를 통하여 언제든 누락된 공제 항목을 소급 적용받아 세금을 돌려받으실 수 있습니다.',
      tooltip: '기타 비정기적인 강사료나 원고료 등 기타소득이 있는 분들은 8.8% 또는 22% 등의 원천세를 5월 확정신고 또는 기한후신고 시 경정청구하여 세 부담을 낮출 수 있는 주요 전략입니다.',
      estimatedAmount: `약 ${genericSavings.toLocaleString()}원 추가 절세 기회`,
      hometaxDocument: '기타소득 원천징수영수증 및 종합소득세 신고서 (주민번호 마스킹)',
      difficulty: 'medium'
    });
  }

  return {
    deductions,
    totalEstimatedSavings,
    requiredDocuments: Array.from(requiredDocsSet)
  };
}
