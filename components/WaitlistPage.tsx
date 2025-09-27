import React, { useEffect } from 'react';
import GradientButton from './GradientButton';

interface WaitlistPageProps {
  onClose: () => void;
}

const WaitlistPage: React.FC<WaitlistPageProps> = ({ onClose }) => {
  useEffect(() => {
    // GA4 waitlist_view 이벤트 전송
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'waitlist_view', {
        event_category: 'Engagement',
        event_label: 'waitlist_modal',
        value: 1
      });
    }
  }, []);

  const handleJoinWaitlist = () => {
    // GA4 waitlist_join 이벤트 전송
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'waitlist_join', {
        event_category: 'Conversion',
        event_label: 'waitlist_form_click',
        value: 1
      });
    }
    
    // 구글폼으로 이동
    window.open('https://docs.google.com/forms/d/1tsJOdnOUH9skMKROcuevlgHmf-sxjenV9UcyzaXDBhU/edit', '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fadeIn">
        <div className="text-6xl mb-6 animate-bounce">🚀</div>
        <h2 className="text-3xl font-bold mb-4">
          <span className="gradient-text">Flik이 곧 출시됩니다!</span>
        </h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          AR 필터로 친구들과 함께하는 실시간 챌린지<br />
          가장 먼저 플레이할 수 있도록 알려드릴게요!
        </p>
        
        <div className="space-y-4">
          <GradientButton
            className="w-full text-lg py-4"
            onClick={handleJoinWaitlist}
            data-cta="waitlist-join"
          >
            대기자 명단에 등록하기
          </GradientButton>
          
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors text-sm underline"
          >
            나중에 하기
          </button>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default WaitlistPage;