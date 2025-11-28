import React from 'react';
import { Navbar } from './components/Layout/Navbar';
import { MainTabs } from './components/Tabs/MainTabs';

const App: React.FC = () => {
  return (
    <div className="h-screen w-full flex flex-col bg-gray-50 text-gray-900 font-sans overflow-hidden">
      <Navbar />
      <MainTabs />
    </div>
  );
};

export default App;