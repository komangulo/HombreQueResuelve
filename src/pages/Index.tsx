import React from 'react';
import { SnctmHeader } from '@/components/SnctmHeader';
import { SnctmContent } from '@/components/SnctmContent';

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SnctmHeader />
      <div className="pt-24"> {/* Add padding to push content below fixed header */}
        <SnctmContent />
      </div>
    </div>
  );
};

export default Index;
