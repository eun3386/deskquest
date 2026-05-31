import React from 'react';

/**
 * Interface HomeProps
 * @property {Array<{name: string, points: number, checked: boolean, icon: string}>} quests
 * @property {function(number): void} onToggleQuest
 * @property {function(): void} onStartScan
 */

/**
 * @param {Object} props
 * @param {Array} props.quests
 * @param {Function} props.onToggleQuest
 * @param {Function} props.onStartScan
 * @returns {JSX.Element}
 */
export default function Home({ quests, onToggleQuest, onStartScan }) {
  const completedCount = quests.filter((q) => q.checked).length;

  return (
    <main className="w-full">
      {/* Minimal Cover Art Banner */}
      <div className="relative w-full h-32 md:h-48 bg-surface-container overflow-hidden">
        <img
          alt="Abstract minimalist line art banner"
          className="w-full h-full object-cover opacity-60 grayscale brightness-110"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-4Egy43h3or_mQPrEEtBJn31luHXOH1WQQ7Tg1ZvDbZlW9I8SUWp_wetShbYm6lNDAXp6rN2XSTz4qfAXnfBlTxVft-0oP15zwJ3-YLyXd-rT8GMwViFmW-UaM7GrSR4rubhXTuTFw0RCNCHvkMMWW-b9lNR0Tm8cNSY0ujEmqUlveuaF4L818xVJX_mq6deC9zAtGHkgmGlR9S3E47AJxGZOh_3xgJbkzZniR8UKOiX6MmtzELr3ppP3J6whIIX1_AMybWxm9kS3"
        />
      </div>

      <div className="px-page-margin relative -mt-8">
        {/* Rocket Emoji */}
        <div className="text-6xl mb-4 animate-bounce-slow cursor-default">🚀</div>

        {/* Page Title */}
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-6">
          김지수의 워크스페이스
        </h1>

        {/* Status Callout Block */}
        <div className="bg-[#F1F1EF] rounded-lg p-stack-md flex items-start gap-3 mb-stack-lg transition-all hover:bg-surface-container-low cursor-default">
          <span className="text-xl">💡</span>
          <p className="font-body-md text-body-md text-on-surface leading-relaxed">
            오늘 지수님의 미세 정리 퀘스트는{' '}
            <span className="font-semibold text-primary">
              {completedCount}/{quests.length}
            </span>{' '}
            진행되었습니다. 완벽하지 않아도 충분해요.
          </p>
        </div>

        <hr className="border-0 border-b border-divider mb-stack-lg" />

        {/* Notion-style Mission List (Board Style) */}
        <section className="space-y-stack-sm mb-24">
          {quests.map((quest, index) => (
            <div
              key={index}
              onClick={() => onToggleQuest(index)}
              className="group flex items-center p-block-padding hover:bg-surface-container-low transition-colors rounded-lg cursor-pointer"
            >
              <div
                className={`w-6 h-6 border rounded mr-3 flex items-center justify-center transition-colors ${
                  quest.checked
                    ? 'bg-primary border-primary'
                    : 'bg-white border-divider group-hover:border-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[16px] transition-opacity ${
                    quest.checked ? 'text-white opacity-100' : 'text-primary opacity-0 group-hover:opacity-10'
                  }`}
                >
                  check
                </span>
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{quest.icon}</span>
                  <span className="font-body-md text-body-md text-on-surface">
                    {quest.name}
                  </span>
                </div>
                <span className="text-label-sm font-label-sm text-text-muted mt-1 ml-7">
                  (보상: {quest.points}P)
                </span>
              </div>
              <span className="material-symbols-outlined text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                chevron_right
              </span>
            </div>
          ))}
        </section>
      </div>

      {/* Floating Action Button (FAB) */}
      <div className="fixed bottom-24 right-page-margin z-40">
        <button
          onClick={onStartScan}
          className="bg-primary-container text-on-primary-container shadow-lg hover:shadow-xl active:scale-95 transition-all px-6 py-3 rounded-full flex items-center gap-2 font-semibold"
        >
          <span className="text-xl">📷</span>
          <span className="font-label-lg text-label-lg">AR 퀘스트 시작하기</span>
        </button>
      </div>
    </main>
  );
}
