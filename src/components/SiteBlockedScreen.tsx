import React from 'react';

export const SiteBlockedScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center p-6">
      <p className="text-base text-center">
        This site is blocked. Please contact the owner to regain access.
      </p>
    </div>
  );
};
