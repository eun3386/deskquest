import React, { useState, useEffect } from 'react';
import Landing from './components/Landing.jsx';
import PaymentModal from './components/PaymentModal.jsx';
import Home from './components/Home.jsx';
import Scan from './components/Scan.jsx';
import ClearModal from './components/ClearModal.jsx';

/**
 * Type Quest
 * @typedef {Object} Quest
 * @property {string} name
 * @property {number} points
 * @property {boolean} checked
 * @property {string} icon
 */

export default function App() {
  // 1. Initial State Persistence via LocalStorage
  const [hasPreOrdered, setHasPreOrdered] = useState(() => {
    return localStorage.getItem('dq_has_preordered') === 'true';
  });
  
  const [points, setPoints] = useState(() => {
    return parseInt(localStorage.getItem('dq_points') || '0', 10);
  });

  const [quests, setQuests] = useState(() => {
    const saved = localStorage.getItem('dq_quests');
    return saved ? JSON.parse(saved) : [
      { name: '1단계: 책상 위 머그컵 스캔하여 치우기', points: 100, checked: false, icon: '📷' },
      { name: '2단계: 침대 위 던져진 옷 1벌 짚기', points: 100, checked: false, icon: '📷' },
      { name: '3단계: 화장대 위 화장솜 통 정돈하기', points: 100, checked: false, icon: '📷' },
    ];
  });

  const [activePage, setActivePage] = useState('home'); 
  const [showPayment, setShowPayment] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // 2. Sync LocalStorage on state changes
  useEffect(() => {
    localStorage.setItem('dq_has_preordered', String(hasPreOrdered));
  }, [hasPreOrdered]);

  useEffect(() => {
    localStorage.setItem('dq_points', String(points));
  }, [points]);

  useEffect(() => {
    localStorage.setItem('dq_quests', JSON.stringify(quests));
  }, [quests]);

  const handleToggleQuest = (index) => {
    setQuests((prevQuests) => {
      const updated = [...prevQuests];
      const targetQuest = updated[index];
      
      let nextPoints = points;
      if (!targetQuest.checked) {
        nextPoints += targetQuest.points;
      } else {
        nextPoints = Math.max(0, nextPoints - targetQuest.points);
      }
      setPoints(nextPoints);
      
      updated[index] = { ...targetQuest, checked: !targetQuest.checked };
      return updated;
    });
  };

  const handleCompleteScanQuest = () => {
    const firstIncompleteIndex = quests.findIndex((q) => !q.checked);
    if (firstIncompleteIndex !== -1) {
      handleToggleQuest(firstIncompleteIndex);
    }
    setActivePage('home');
    setShowModal(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    setHasPreOrdered(true);
  };

  const isAllCompleted = quests.every((q) => q.checked);

  if (!hasPreOrdered) {
    return (
      <div className="bg-surface-default min-h-screen text-on-surface antialiased">
        <Landing onOrderClick={() => setShowPayment(true)} />
        <PaymentModal
          show={showPayment}
          onClose={() => setShowPayment(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </div>
    );
  }

  return (
    <div className="bg-surface-default min-h-screen text-on-surface flex flex-col font-body-md antialiased pb-32">
      {/* Top App Bar */}
      <nav className="flex justify-between items-center w-full px-page-margin h-14 sticky top-0 bg-surface border-b border-divider z-50">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary cursor-pointer hover:bg-surface-container transition-colors p-2 rounded-full">
            menu
          </span>
          <span className="text-body-lg font-semibold text-on-surface">Kim Ji-su</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-label-sm font-semibold text-primary-container bg-primary/10 px-3 py-1.5 rounded-full mr-2">
            🏆 {points}P
          </span>
          <span className="material-symbols-outlined text-text-muted hover:bg-surface-container transition-colors p-2 rounded-full cursor-pointer">
            search
          </span>
        </div>
      </nav>

      {/* Main Page Swapper */}
      <div className="flex-grow">
        {activePage === 'home' && (
          <Home
            quests={quests}
            onToggleQuest={handleToggleQuest}
            onStartScan={() => setActivePage('scan')}
          />
        )}
        {activePage === 'scan' && (
          <Scan
            onCompleteQuest={handleCompleteScanQuest}
            onBackToHome={() => setActivePage('home')}
          />
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <footer className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-1 bg-surface pb-safe border-t border-divider h-16">
        <button
          onClick={() => setActivePage('home')}
          className={`flex flex-col items-center justify-center w-full h-full p-2 rounded-lg transition-all ${
            activePage === 'home' ? 'text-primary font-bold scale-95' : 'text-text-muted hover:bg-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined">home</span>
          <span className="text-label-sm">Home</span>
        </button>
        <button
          onClick={() => setActivePage('scan')}
          className={`flex flex-col items-center justify-center w-full h-full p-2 rounded-lg transition-all ${
            activePage === 'scan' ? 'text-primary font-bold scale-95' : 'text-text-muted hover:bg-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined">center_focus_weak</span>
          <span className="text-label-sm">Scan</span>
        </button>
        <button className="flex flex-col items-center justify-center text-text-muted hover:bg-surface-container-low p-2 rounded-lg transition-all w-full h-full">
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="text-label-sm">Archive</span>
        </button>
        <button className="flex flex-col items-center justify-center text-text-muted hover:bg-surface-container-low p-2 rounded-lg transition-all w-full h-full">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-label-sm">Settings</span>
        </button>
      </footer>

      {/* Reward Splash Popup Modal */}
      <ClearModal
        show={showModal}
        rewardPoints={100}
        isAllCompleted={isAllCompleted}
        onNext={() => {
          setShowModal(false);
          if (isAllCompleted) {
            setActivePage('home');
          } else {
            setActivePage('scan');
          }
        }}
        onClose={() => {
          setShowModal(false);
          setActivePage('home');
        }}
      />
    </div>
  );
}
