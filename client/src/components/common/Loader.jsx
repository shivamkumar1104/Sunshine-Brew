import React from 'react';

export default function Loader({ fullScreen = false, label = 'Loading...' }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="w-10 h-10 rounded-full border-2 border-[#5C1A1A] border-t-transparent animate-spin" />
      {label && <p className="text-xs font-medium text-espresso-roast/70">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center px-4">
        {content}
      </div>
    );
  }
  return content;
}
