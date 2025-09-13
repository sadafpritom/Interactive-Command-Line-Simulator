import React from 'react';
import { Palette } from 'lucide-react';
import { Theme } from '../types';

interface ThemeSelectorProps {
  themes: Theme[];
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  themes,
  currentTheme,
  onThemeChange
}) => {
  return (
    <div className="relative group">
      <button className={`p-2 rounded-lg ${currentTheme.colors.bg} ${currentTheme.colors.text} border border-gray-600 hover:border-gray-500 transition-all duration-200 flex items-center space-x-2`}>
        <Palette className="w-4 h-4" />
        <span className="text-sm">{currentTheme.name}</span>
      </button>
      
      <div className="absolute right-0 top-full mt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className={`${currentTheme.colors.bg} border border-gray-600 rounded-lg shadow-lg overflow-hidden`}>
          {themes.map((theme) => (
            <button
              key={theme.name}
              onClick={() => onThemeChange(theme)}
              className={`w-full text-left px-4 py-3 hover:bg-gray-700 transition-colors flex items-center space-x-3 ${
                theme.name === currentTheme.name ? 'bg-gray-700' : ''
              }`}
            >
              <div className={`w-4 h-4 rounded-full ${theme.colors.accent.replace('text-', 'bg-')}`}></div>
              <span className={theme.colors.text}>{theme.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};