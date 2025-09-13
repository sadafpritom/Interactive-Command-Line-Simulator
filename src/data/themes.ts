import { Theme } from '../types';

export const themes: Theme[] = [
  {
    name: 'Default Dark',
    colors: {
      bg: 'bg-gray-900',
      text: 'text-gray-100',
      accent: 'text-blue-400',
      success: 'text-green-400',
      error: 'text-red-400',
      warning: 'text-yellow-400',
      prompt: 'text-cyan-400'
    }
  },
  {
    name: 'Matrix Green',
    colors: {
      bg: 'bg-black',
      text: 'text-green-400',
      accent: 'text-green-300',
      success: 'text-lime-400',
      error: 'text-red-500',
      warning: 'text-yellow-300',
      prompt: 'text-green-200'
    }
  },
  {
    name: 'Cyberpunk',
    colors: {
      bg: 'bg-purple-950',
      text: 'text-purple-100',
      accent: 'text-pink-400',
      success: 'text-cyan-400',
      error: 'text-red-400',
      warning: 'text-yellow-400',
      prompt: 'text-purple-300'
    }
  }
];