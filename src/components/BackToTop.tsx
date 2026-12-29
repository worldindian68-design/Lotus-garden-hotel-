import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-[calc(max(1rem,env(safe-area-inset-bottom))+98px)] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+98px)] sm:right-[max(1.25rem,env(safe-area-inset-right))] z-30 w-10 h-10 rounded-full bg-[#2C2622] text-[#DBC49C] border border-[#C8AD82]/50 hover:bg-[#3D352F] hover:border-[#DBC49C] flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-md"
    >
      <ArrowUp className="w-4 h-4" strokeWidth={1.6} />
    </button>
  );
};
