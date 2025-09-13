import { useState, useCallback } from 'react';
import { Command } from '../types';
import { executeCommand } from '../utils/commandHandler';
import { challenges as initialChallenges } from '../data/challenges';

export const useTerminal = () => {
  const [currentPath, setCurrentPath] = useState('/home/user');
  const [commandHistory, setCommandHistory] = useState<Command[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [challenges, setChallenges] = useState(initialChallenges);

  const addCommand = useCallback((input: string) => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const output = executeCommand(trimmedInput, currentPath, setCurrentPath);
    const command: Command = {
      input: trimmedInput,
      output,
      timestamp: new Date()
    };

    setCommandHistory(prev => [...prev, command]);
    setHistoryIndex(-1);

    // Check if command completes any challenges
    setChallenges(prev => 
      prev.map(challenge => {
        if (!challenge.completed && trimmedInput === challenge.solution) {
          return { ...challenge, completed: true };
        }
        return challenge;
      })
    );
  }, [currentPath]);

  const getHistoryCommand = useCallback((direction: 'up' | 'down') => {
    if (commandHistory.length === 0) return '';

    let newIndex = historyIndex;
    
    if (direction === 'up') {
      newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
    } else {
      newIndex = historyIndex === -1 ? -1 : Math.min(commandHistory.length - 1, historyIndex + 1);
    }
    
    setHistoryIndex(newIndex);
    return newIndex === -1 ? '' : commandHistory[newIndex].input;
  }, [commandHistory, historyIndex]);

  const clearHistory = useCallback(() => {
    setCommandHistory([]);
    setHistoryIndex(-1);
  }, []);

  const resetChallenges = useCallback(() => {
    setChallenges(initialChallenges.map(challenge => ({ ...challenge, completed: false })));
  }, []);

  const completedChallenges = challenges.filter(c => c.completed);
  const totalPoints = completedChallenges.reduce((sum, c) => sum + c.points, 0);

  return {
    currentPath,
    commandHistory,
    challenges,
    completedChallenges,
    totalPoints,
    addCommand,
    getHistoryCommand,
    clearHistory,
    resetChallenges
  };
};