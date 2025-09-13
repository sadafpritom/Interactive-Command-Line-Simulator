import React, { useState, useRef, useEffect } from 'react';
import { Theme } from '../types';
import { useTerminal } from '../hooks/useTerminal';

interface TerminalProps {
  theme: Theme;
}

export const Terminal: React.FC<TerminalProps> = ({ theme }) => {
  const [currentInput, setCurrentInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const { 
    currentPath, 
    commandHistory, 
    addCommand, 
    getHistoryCommand 
  } = useTerminal();

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [commandHistory]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim() === 'clear') {
      // Handle clear separately to reset the display
      setCurrentInput('');
      // Clear history is handled in the parent component
      return;
    }
    addCommand(currentInput);
    setCurrentInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const command = getHistoryCommand('up');
      setCurrentInput(command);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const command = getHistoryCommand('down');
      setCurrentInput(command);
    }
  };

  const formatOutput = (output: string) => {
    if (output === 'CLEAR_SCREEN') return null;
    
    // Color-code different types of output
    const lines = output.split('\n');
    return lines.map((line, index) => {
      let colorClass = theme.colors.text;
      
      if (line.includes('ERROR')) {
        colorClass = theme.colors.error;
      } else if (line.includes('WARNING')) {
        colorClass = theme.colors.warning;
      } else if (line.includes('INFO')) {
        colorClass = theme.colors.success;
      } else if (line.startsWith('d') || line.includes('directory')) {
        colorClass = theme.colors.accent;
      }
      
      return (
        <div key={index} className={colorClass}>
          {line}
        </div>
      );
    });
  };

  const getPrompt = () => {
    const username = 'user';
    const hostname = 'terminal';
    const shortPath = currentPath.replace('/home/user', '~');
    return `${username}@${hostname}:${shortPath}$ `;
  };

  return (
    <div className={`${theme.colors.bg} ${theme.colors.text} h-full font-mono text-sm flex flex-col transition-all duration-300`}>
      <div 
        ref={outputRef}
        className="flex-1 p-4 overflow-y-auto space-y-1"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Welcome message */}
        <div className={theme.colors.success}>
          Welcome to Interactive Terminal Simulator v1.0
        </div>
        <div className={theme.colors.text}>
          Type 'help' for available commands or explore the challenges!
        </div>
        <div className="h-2"></div>

        {/* Command history */}
        {commandHistory.map((command, index) => (
          <div key={index} className="space-y-1">
            <div className="flex">
              <span className={theme.colors.prompt}>{getPrompt()}</span>
              <span className={theme.colors.text}>{command.input}</span>
            </div>
            {command.output !== 'CLEAR_SCREEN' && (
              <div className="ml-2 whitespace-pre-wrap">
                {formatOutput(command.output)}
              </div>
            )}
          </div>
        ))}

        {/* Current input line */}
        <form onSubmit={handleSubmit} className="flex">
          <label className={`${theme.colors.prompt} flex-shrink-0`}>
            {getPrompt()}
          </label>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`bg-transparent outline-none flex-1 ${theme.colors.text} caret-current`}
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
};