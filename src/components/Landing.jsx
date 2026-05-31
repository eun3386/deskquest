import React from 'react';

/**
 * Interface LandingProps
 * @property {function(): void} onOrderClick
 */

/**
 * @param {Object} props
 * @param {Function} props.onOrderClick
 * @returns {JSX.Element}
 */
export default function Landing({ onOrderClick }) {
  return (
    <main className="w-full bg-surface-default text-on-surface px-page-margin pt-10 pb-32 max-w-md mx-auto">
      {/* Brand Icon & Tag */}
      <div className="flex items-center gap-2 mb-4 justify-center">
        <span className="text-3xl">🚀</span>
        <span className="font-semibold text-primary text-body-lg">DeskQuest Pre-sale</span>
      </div>

      {/* Hero Section */}
      <section className="text-center mb-stack-lg">
        <h1 className="font-display-lg text-display-lg text-on-surface leading-tight mb-4">
          날 잡고 해야 하는<br />완벽한 대청소는 포기하세요.
        </h1>
        <p className="font-body-md text-body-md text-text-muted leading-relaxed max-w-sm mx-auto">
          인스타그램에서 산 예쁜 수납함마저 어떻게 채울지 고민하다 방치하셨나요? 당신의 잘못이 아닙니다. 완벽해야 한다는 부담감이 당신의 시작을 막고 있을 뿐입니다.
        </p>
      </section>

      {/* Video Mockup Visual Placeholder */}
      <div className="relative w-full h-48 bg-surface-container rounded-xl overflow-hidden mb-stack-lg border border-divider flex items-center justify-center">
        <div className="absolute inset-0 camera-overlay z-10"></div>
        <img
          alt="15-sec WebAR Demo Mockup"
          className="w-full h-full object-cover opacity-70 grayscale"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsEFAKXTbJcduUzGr-xMSIxwde6L8f7AzmysTDYtW5wzAFEwMpuPD56-AIycug_3lqUdwKXleKB2VZ8qcpmV574OOigmMCsPPXHh-_LWIc89wqxuiRiOBeF9INXotlGVfKFaU1BhM0TgYcuyGVNij0rs0qDkl9hqum84C5dZ5cc6BUKoDn06WFRK2p8nBnsuDU2Qp1t718L-zRhOAZzUP_QLf2lC3jqvCz9f7iP8tVL4qEhJj7AmrQr9hgwvfaE_LLRSBRsrbJzlTO"
        />
        <div className="absolute z-20 flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-4xl text-primary animate-pulse-subtle">play_circle</span>
          <span className="text-label-sm font-semibold text-on-surface">15초 WebAR 스캔 데모 보기</span>
        </div>
      </div>

      {/* Empathy & Value Section */}
      <section className="bg-[#F1F1EF] rounded-lg p-stack-md mb-stack-lg space-y-3">
        <h3 className="font-headline-md text-headline-md text-on-surface">💡 왜 기존의 정리는 실패할까요?</h3>
        <p className="font-body-md text-body-md text-on-surface leading-relaxed">
          시중의 정리법들은 우리에게 너무 많은 <strong>'의사결정'</strong>을 강요합니다. 버리고 남길 것을 완벽히 분류하는 일은 뇌에 엄청난 인지적 피로를 줍니다. 
          <br /><br />
          <strong>DeskQuest는 다릅니다.</strong> 고민을 강요하지 않습니다. 카메라를 켜면 AI가 치우기 가장 쉬운 <strong>딱 한 개의 사물</strong>만 짚어줍니다. 당신은 그 물건을 10초 만에 옮기기만 하면 됩니다.
        </p>
      </section>

      {/* Mafia Offer Pricing Card */}
      <section className="border border-primary-container/30 bg-surface-container-low rounded-xl p-6 mb-stack-lg shadow-sm text-center">
        <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
          얼리버드 서포터 한정 혜택 (100명 한정)
        </span>
        <h3 className="font-headline-lg text-headline-lg text-on-surface mt-4 mb-2">
          비움버퍼는 평생 소장, 환불은 100%
        </h3>
        <p className="font-body-md text-body-md text-text-muted mb-6 leading-relaxed">
          가입 시 3만 원 상당의 인테리어용 실물 '비움버퍼'를 즉시 배송해 드립니다. 30일 동안 정리 습관이 붙지 않아 불만족 시 <strong>100% 전액 환불</strong>해 드리며, 배송된 비움버퍼는 반품 필요 없이 그대로 소장하셔도 좋습니다.
        </p>
        
        <div className="flex items-baseline justify-center gap-2 mb-6">
          <span className="text-text-muted line-through text-body-md">연 99,000원</span>
          <span className="text-display-lg font-bold text-primary">29,900원</span>
          <span className="text-label-sm text-text-muted">/ 평생 소장</span>
        </div>

        {/* Final CTA Button */}
        <button
          onClick={onOrderClick}
          className="w-full bg-primary-container text-on-primary-container font-semibold py-4 px-6 rounded-full flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-md"
        >
          <span>👉 일단 비움버퍼는 무료로 받고, 고민은 30일 뒤에</span>
        </button>
      </section>

      {/* Minimial FAQ Section */}
      <section className="space-y-4">
        <h4 className="font-headline-md text-headline-md text-on-surface">🙋‍♂️ 자주 묻는 질문</h4>
        <div className="space-y-3">
          <div className="border-b border-divider pb-3">
            <p className="font-bold text-body-md mb-1">Q. 진짜 환불해도 비움버퍼는 반품 안 해도 되나요?</p>
            <p className="font-body-md text-text-muted leading-relaxed">네, 참지 말고 환불하세요. 정리가 실패한 속상한 마음에 반품 택배를 싸야 하는 귀찮은 노동까지 얹고 싶지 않습니다. 비움버퍼는 그대로 서포터님의 것입니다.</p>
          </div>
          <div className="border-b border-divider pb-3">
            <p className="font-bold text-body-md mb-1">Q. 방 안의 촬영 영상이 노출되면 어쩌죠?</p>
            <p className="font-body-md text-text-muted leading-relaxed">DeskQuest는 100% 온디바이스(On-device) AI 기술을 사용합니다. 어떤 이미지도 서버로 전송되거나 저장되지 않으므로 사생활 침해 걱정이 전혀 없습니다.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
