import React, { useState } from 'react';
import { Header } from './components/Header';
import { Terminal } from './components/Terminal';
import { ChallengePanel } from './components/ChallengePanel';
import { themes } from './data/themes';
import { useTerminal } from './hooks/useTerminal';

function App() {
  const [currentTheme, setCurrentTheme] = useState(themes[0]);
  const [showChallenges, setShowChallenges] = useState(false);
  
  const { 
    challenges, 
    totalPoints, 
    clearHistory, 
    resetChallenges 
  } = useTerminal();

  const handleClearTerminal = () => {
    clearHistory();
    // Force a re-render by updating the key
    window.location.reload();
  };

  return (
    <div className="h-screen flex flex-col">
      <Header
        theme={currentTheme}
        themes={themes}
        onThemeChange={setCurrentTheme}
        onToggleChallenges={() => setShowChallenges(!showChallenges)}
        onClearTerminal={handleClearTerminal}
        onResetChallenges={resetChallenges}
        showChallenges={showChallenges}
        totalPoints={totalPoints}
      />
      
      <div className="flex-1 flex">
        <div className={`flex-1 ${showChallenges ? 'lg:flex-1' : 'w-full'} transition-all duration-300`}>
          <Terminal theme={currentTheme} />
        </div>
        
        {showChallenges && (
          <div className="w-full lg:w-80 xl:w-96">
            <ChallengePanel
              challenges={challenges}
              theme={currentTheme}
              totalPoints={totalPoints}
              onClose={() => setShowChallenges(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;