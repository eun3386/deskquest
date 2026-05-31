import React, { useEffect, useState } from 'react';

/**
 * Interface ClearModalProps
 * @property {boolean} show
 * @property {function(): void} onNext
 * @property {function(): void} onClose
 * @property {number} rewardPoints
 * @property {boolean} isAllCompleted
 */

/**
 * @param {Object} props
 * @param {boolean} props.show
 * @param {Function} props.onNext
 * @param {Function} props.onClose
 * @param {number} props.rewardPoints
 * @param {boolean} props.isAllCompleted
 * @returns {JSX.Element|null}
 */
export default function ClearModal({ show, onNext, onClose, rewardPoints, isAllCompleted }) {
  const [floatY, setFloatY] = useState(0);

  useEffect(() => {
    if (!show) return;
    let direction = 1;
    const interval = setInterval(() => {
      setFloatY((prev) => {
        const next = prev + 0.2 * direction;
        if (Math.abs(next) > 6) {
          direction *= -1;
        }
        return next;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-black/20 backdrop-blur-sm">
      {/* Notion Inline Style Modal */}
      <div className="bg-surface-default w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300 border border-divider">
        {/* Modal Content */}
        <div className="p-8 flex flex-col items-center text-center">
          {/* Floating Emoji */}
          <div
            style={{ transform: `translateY(${floatY}px)` }}
            className="text-6xl mb-6 select-none transition-transform hover:scale-110 cursor-default"
          >
            {isAllCompleted ? '🏆' : '🥳'}
          </div>

          {/* Headline */}
          <h2 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface mb-stack-md">
            {isAllCompleted ? '🎉 모든 퀘스트 완료!' : '🎉 퀘스트 클리어! 성공률 +33%'}
          </h2>

          {/* Reward Callout Block */}
          <div className="w-full bg-[#F1F1EF] p-4 rounded-lg mb-stack-md flex items-center justify-center gap-3">
            <span className="text-xl">🎁</span>
            <span className="text-body-md font-body-md text-on-surface">
              {isAllCompleted
                ? '지수님의 책상 위가 완벽하게 정돈되었습니다!'
                : `+${rewardPoints} 포인트가 적립되었습니다.`}
            </span>
          </div>

          {/* Body Text */}
          <p className="text-body-md font-body-md text-text-muted mb-stack-lg leading-relaxed">
            {isAllCompleted
              ? '3단계 마이크로 습관 퀘스트를 완벽히 완수하셨습니다. 이제 기분 좋은 공간에서 높은 생산성을 느껴 보세요!'
              : '작은 정리가 지수님의 마음에 5%의 온전한 쉼터를 만들었습니다. 참 잘하셨어요.'}
          </p>

          {/* Action Button */}
          <button
            onClick={onNext}
            className="w-full bg-primary-container text-on-primary-container font-semibold py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95 hover:opacity-90 shadow text-body-md"
          >
            {isAllCompleted ? '🏠 대시보드로 돌아가기' : '다음 퀘스트로 ➡️'}
          </button>

          {/* Secondary Action */}
          {!isAllCompleted && (
            <button
              onClick={onClose}
              className="mt-4 text-primary font-label-lg text-label-lg flex items-center gap-1 hover:underline active:scale-98 transition-all"
            >
              <span>🏠</span> 대시보드로 돌아가기
            </button>
          )}
        </div>

        {/* Decorative Bottom Bar */}
        <div className="h-1 bg-gradient-to-r from-primary-fixed-dim via-primary to-primary-container opacity-20"></div>
      </div>
    </div>
  );
}
