import React, { ReactNode } from 'react';

interface Props {
  leftSidebar: ReactNode;
  main: ReactNode;
  rightSidebar: ReactNode;
}

export const ThreeColumnLayout: React.FC<Props> = ({ leftSidebar, main, rightSidebar }) => {
  return (
    <div className="flex flex-1 h-[calc(100vh-3.5rem)] overflow-hidden bg-gray-50">
      {/* Left Sidebar */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-hidden shrink-0">
        {leftSidebar}
      </aside>

      {/* Main Canvas */}
      <main className="flex-1 overflow-hidden relative flex flex-col">
        {main}
      </main>

      {/* Right Sidebar */}
      <aside className="w-72 bg-white border-l border-gray-200 flex flex-col overflow-hidden shrink-0">
        {rightSidebar}
      </aside>
    </div>
  );
};