import React, { useState } from 'react';

/**
 * Interface PaymentModalProps
 * @property {boolean} show
 * @property {function(): void} onClose
 * @property {function(): void} onPaymentSuccess
 */

/**
 * @param {Object} props
 * @param {boolean} props.show
 * @param {Function} props.onClose
 * @param {Function} props.onPaymentSuccess
 * @returns {JSX.Element|null}
 */
export default function PaymentModal({ show, onClose, onPaymentSuccess }) {
  const [step, setStep] = useState(1); // 1: Pay method, 2: Loading, 3: Address Form, 4: Success & Welcome
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  if (!show) return null;

  const handlePaySubmit = () => {
    setStep(2);
    // Simulating secure PG payment processor gateway
    setTimeout(() => {
      setStep(3);
    }, 1500);
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address || !phone) return;
    setStep(4);
  };

  const handleFinalSuccess = () => {
    setStep(1); // Reset step state
    onPaymentSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-page-margin bg-black/30 backdrop-blur-sm">
      <div className="bg-surface-default w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col border border-divider animate-in fade-in zoom-in duration-300">
        
        {/* Modal Header */}
        <header className="flex justify-between items-center px-6 py-4 border-b border-divider bg-surface-secondary">
          <span className="font-semibold text-body-lg text-on-surface">📦 안전 모의 사전 결제</span>
          <span
            onClick={onClose}
            className="material-symbols-outlined text-text-muted cursor-pointer hover:bg-secondary-container/30 p-1.5 rounded-full"
          >
            close
          </span>
        </header>

        {/* Modal Body */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <span className="text-xs font-semibold text-text-muted">주문 상품: DeskQuest 종신 멤버십 + 실물 비움버퍼</span>
                <h4 className="font-bold text-headline-lg text-primary mt-1">29,900원</h4>
              </div>

              {/* Pay Methods */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handlePaySubmit}
                  className="border border-divider py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors text-body-md"
                >
                  💳 신용카드
                </button>
                <button
                  onClick={handlePaySubmit}
                  className="border border-divider py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors text-body-md"
                >
                  🔵 토스페이
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col items-center justify-center py-10 space-y-4">
              <span className="material-symbols-outlined text-5xl text-primary animate-spin">sync</span>
              <p className="font-semibold text-body-md text-text-muted">보안 결제 게이트웨이 승인 중...</p>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleAddressSubmit} className="space-y-4">
              <div className="bg-green-50 text-green-800 p-3 rounded-lg text-body-md flex items-center gap-2 mb-4 border border-green-200">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>모의 결제 성공! 실물 비움버퍼 배송지를 입력해 주세요.</span>
              </div>

              <div className="space-y-1">
                <label className="text-label-sm font-semibold text-text-muted">📞 휴대폰 번호</label>
                <input
                  type="text"
                  required
                  placeholder="010-0000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-divider px-3 py-2 rounded-lg focus:outline-none focus:border-primary text-body-md"
                />
              </div>

              <div className="space-y-1">
                <label className="text-label-sm font-semibold text-text-muted">🏠 배송지 주소</label>
                <input
                  type="text"
                  required
                  placeholder="비움버퍼를 수령하실 상세 주소"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-divider px-3 py-2 rounded-lg focus:outline-none focus:border-primary text-body-md"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary-container text-on-primary-container font-semibold py-3.5 rounded-full shadow hover:opacity-90 active:scale-98 transition-all text-body-md"
              >
                배송 정보 등록 및 완료 ➡️
              </button>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-4 space-y-6">
              <div className="text-6xl animate-bounce-slow select-none">🎉</div>
              <div className="space-y-2">
                <h3 className="font-bold text-headline-lg text-on-surface">사전 예약이 완료되었습니다!</h3>
                <p className="text-body-md text-text-muted leading-relaxed">
                  지수님의 첫 번째 <strong>실물 비움버퍼</strong>가 배송팀을 통해 3영업일 이내에 즉시 발송됩니다. 
                  <br /><br />
                  비움버퍼가 집에 도착하기 전, 아래 버튼을 눌러 미세 정리를 가볍게 미리 연습해 보세요.
                </p>
              </div>

              <button
                onClick={handleFinalSuccess}
                className="w-full bg-primary-container text-on-primary-container font-semibold py-4 rounded-full shadow hover:opacity-90 active:scale-95 transition-all text-body-md"
              >
                🏠 나의 정리 대시보드로 이동하기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
