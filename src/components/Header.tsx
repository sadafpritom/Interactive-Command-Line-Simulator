import React from 'react';
import { Terminal, Target, RotateCcw } from 'lucide-react';
import { Theme } from '../types';
import { ThemeSelector } from './ThemeSelector';

interface HeaderProps {
  theme: Theme;
  themes: Theme[];
  onThemeChange: (theme: Theme) => void;
  onToggleChallenges: () => void;
  onClearTerminal: () => void;
  onResetChallenges: () => void;
  showChallenges: boolean;
  totalPoints: number;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  themes,
  onThemeChange,
  onToggleChallenges,
  onClearTerminal,
  onResetChallenges,
  showChallenges,
  totalPoints
}) => {
  return (
    <header className={`${theme.colors.bg} ${theme.colors.text} border-b border-gray-600 p-4 transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Terminal className={`w-6 h-6 ${theme.colors.accent}`} />
          <h1 className="text-xl font-bold">Interactive Terminal Simulator</h1>
          {totalPoints > 0 && (
            <div className={`px-3 py-1 rounded-full text-sm bg-yellow-500/20 ${theme.colors.warning} border border-yellow-500/30`}>
              🏆 {totalPoints} points
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleChallenges}
            className={`p-2 rounded-lg border border-gray-600 hover:border-gray-500 transition-all duration-200 flex items-center space-x-2 ${
              showChallenges ? theme.colors.accent : theme.colors.text
            }`}
          >
            <Target className="w-4 h-4" />
            <span className="text-sm">Challenges</span>
          </button>
          
          <button
            onClick={onClearTerminal}
            className={`p-2 rounded-lg ${theme.colors.bg} ${theme.colors.text} border border-gray-600 hover:border-gray-500 transition-all duration-200`}
            title="Clear Terminal"
          >
            <Terminal className="w-4 h-4" />
          </button>
          
          <button
            onClick={onResetChallenges}
            className={`p-2 rounded-lg ${theme.colors.bg} ${theme.colors.text} border border-gray-600 hover:border-gray-500 transition-all duration-200`}
            title="Reset Challenges"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          
          <ThemeSelector 
            themes={themes}
            currentTheme={theme}
            onThemeChange={onThemeChange}
          />
        </div>
      </div>
    </header>
  );
};