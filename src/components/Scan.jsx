import React, { useState, useEffect, useRef } from 'react';

/**
 * Interface ScanProps
 * @property {function(): void} onCompleteQuest
 * @property {function(): void} onBackToHome
 */

/**
 * @param {Object} props
 * @param {Function} props.onCompleteQuest
 * @param {Function} props.onBackToHome
 * @returns {JSX.Element}
 */
export default function Scan({ onCompleteQuest, onBackToHome }) {
  const [seconds, setSeconds] = useState(10);
  const [isFinishing, setIsFinishing] = useState(false);
  const [useFallback, setUseFallback] = useState(false); // Failsafe Hybrid Fallback Mode
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // 1. HTML5 Video stream camera acquisition
  useEffect(() => {
    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setUseFallback(true);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          try {
            await videoRef.current.play();
          } catch (_) {
            // autoPlay policy may block; video will play on user interaction
          }
        }
      } catch (err) {
        console.error('Camera error:', err);
        setUseFallback(true);
      }
    }
    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // 2. Real-time 10s countdown timer
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const handleFinish = () => {
    setIsFinishing(true);
    setTimeout(() => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      onCompleteQuest();
    }, 800);
  };

  return (
    <main className="relative flex-grow overflow-hidden bg-black h-[calc(100vh-3.5rem)] mt-14 flex flex-col">
      
      {/* 1. Camera Feed / Failsafe Fallback Background Swapper */}
      <div className="absolute inset-0 z-0 bg-black">
        {useFallback ? (
          // Failsafe Fallback: High-fidelity Workspace Mockup (Guarantees 100% demo uptime everywhere)
          <img
            className="w-full h-full object-cover opacity-80 animate-fade-in"
            alt="Failsafe minimalist workspace feed"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsEFAKXTbJcduUzGr-xMSIxwde6L8f7AzmysTDYtW5wzAFEwMpuPD56-AIycug_3lqUdwKXleKB2VZ8qcpmV574OOigmMCsPPXHh-_LWIc89wqxuiRiOBeF9INXotlGVfKFaU1BhM0TgYcuyGVNij0rs0qDkl9hqum84C5dZ5cc6BUKoDn06WFRK2p8nBnsuDU2Qp1t718L-zRhOAZzUP_QLf2lC3jqvCz9f7iP8tVL4qEhJj7AmrQr9hgwvfaE_LLRSBRsrbJzlTO"
          />
        ) : (
          // Native WebRTC Camera Feed
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover opacity-90"
          />
        )}
        <div className="absolute inset-0 camera-overlay z-10"></div>
      </div>

      {/* 2. UI Elements Overlay (Guaranteed to render under any mode) */}
      <div className="absolute inset-0 z-10 flex flex-col items-center px-page-margin py-stack-lg justify-between pb-32">
        {/* Top Floating Callout Block */}
        <div className="w-full max-w-md notion-callout p-block-padding flex items-center gap-3 shadow-sm animate-pulse-subtle">
          <span className="text-xl">⏱️</span>
          <p className="text-body-md font-medium text-on-surface">
            {seconds > 0 ? `${seconds}초 퀘스트 작동 중: 타겟을 찾았습니다!` : '고민을 중단하고 즉시 정리하세요!'}
          </p>
        </div>

        {/* AR Target Indicator Frame (Centered) */}
        <div className="flex-grow flex items-center justify-center relative w-full my-auto">
          <div className="ar-glow w-48 h-48 rounded-xl relative flex items-center justify-center transition-transform duration-100 animate-pulse-subtle">
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary-container rounded-tl-sm"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary-container rounded-tr-sm"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary-container rounded-bl-sm"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary-container rounded-br-sm"></div>

            {/* Identification Tag */}
            <div className="absolute -top-10 bg-primary-container text-white px-3 py-1 rounded-full text-label-sm font-label-sm flex items-center gap-1 whitespace-nowrap shadow">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              타겟 물건 포커싱 완료
            </div>
          </div>
        </div>

        {/* Bottom Secondary Callout & Action */}
        <div className="w-full max-w-md space-y-4">
          <div className="notion-callout p-block-padding flex items-start gap-3 shadow-sm border border-white/20">
            <span className="text-xl mt-0.5">📦</span>
            <p className="text-body-md text-on-surface leading-relaxed">
              제자리를 모르겠다면? 고민 없이 근처 <span className="font-semibold text-primary">비움버퍼</span> 안에 쏙 던져 넣으세요!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-3">
            <button
              onClick={() => {
                if (streamRef.current) {
                  streamRef.current.getTracks().forEach((track) => track.stop());
                }
                onBackToHome();
              }}
              className="bg-secondary/20 backdrop-blur text-white font-medium py-2 px-4 rounded-full flex items-center gap-1 hover:bg-secondary/40 active:scale-95 transition-all text-body-md"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
              취소
            </button>
            <button
              onClick={handleFinish}
              disabled={isFinishing}
              className={`text-on-primary font-medium py-2 px-6 rounded-full flex items-center gap-2 active:scale-95 transition-all shadow ${
                isFinishing ? 'bg-green-600' : 'bg-primary-container hover:opacity-90'
              }`}
            >
              {isFinishing ? (
                <>
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  완료 중...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">timer</span>
                  {seconds > 0 ? `퀘스트 완료하기 (${seconds}s)` : '퀘스트 완료하기'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
