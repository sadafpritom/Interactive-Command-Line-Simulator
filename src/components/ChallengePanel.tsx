import React from 'react';
import { Trophy, CheckCircle, Clock, Target } from 'lucide-react';
import { Challenge, Theme } from '../types';

interface ChallengePanelProps {
  challenges: Challenge[];
  theme: Theme;
  totalPoints: number;
  onClose: () => void;
}

export const ChallengePanel: React.FC<ChallengePanelProps> = ({
  challenges,
  theme,
  totalPoints,
  onClose
}) => {
  const completedCount = challenges.filter(c => c.completed).length;

  return (
    <div className={`${theme.colors.bg} ${theme.colors.text} h-full flex flex-col border-l border-gray-600 transition-all duration-300`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-600 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Target className={`w-5 h-5 ${theme.colors.accent}`} />
          <h2 className="text-lg font-semibold">Challenges</h2>
        </div>
        <button
          onClick={onClose}
          className={`${theme.colors.text} hover:${theme.colors.accent} transition-colors`}
        >
          ✕
        </button>
      </div>

      {/* Stats */}
      <div className="p-4 border-b border-gray-600">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme.colors.success}`}>
              {completedCount}/{challenges.length}
            </div>
            <div className="text-xs opacity-75">Completed</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme.colors.accent}`}>
              {totalPoints}
            </div>
            <div className="text-xs opacity-75">Points</div>
          </div>
        </div>
      </div>

      {/* Challenge List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className={`border rounded-lg p-4 transition-all duration-200 ${
              challenge.completed
                ? `border-green-500 bg-green-500/10`
                : `border-gray-600 hover:border-gray-500`
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                {challenge.completed ? (
                  <CheckCircle className={`w-5 h-5 ${theme.colors.success}`} />
                ) : (
                  <Clock className={`w-5 h-5 ${theme.colors.warning}`} />
                )}
                <h3 className="font-semibold">{challenge.title}</h3>
              </div>
              <div className={`text-sm ${theme.colors.accent} flex items-center`}>
                <Trophy className="w-4 h-4 mr-1" />
                {challenge.points}
              </div>
            </div>
            
            <p className="text-sm opacity-90 mb-3">{challenge.description}</p>
            
            {!challenge.completed && (
              <div className="border-t border-gray-600 pt-3">
                <div className="text-xs opacity-75 mb-1">Hint:</div>
                <div className={`text-sm ${theme.colors.accent} font-mono bg-black/30 p-2 rounded`}>
                  {challenge.hint}
                </div>
              </div>
            )}
            
            {challenge.completed && (
              <div className="border-t border-green-500/30 pt-3">
                <div className={`text-sm ${theme.colors.success} font-mono bg-green-500/20 p-2 rounded`}>
                  ✓ Solution: {challenge.solution}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="p-4 border-t border-gray-600">
        <div className="flex justify-between text-sm mb-2">
          <span>Progress</span>
          <span>{Math.round((completedCount / challenges.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              completedCount === challenges.length ? 'bg-green-500' : theme.colors.accent.replace('text-', 'bg-')
            }`}
            style={{ width: `${(completedCount / challenges.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};