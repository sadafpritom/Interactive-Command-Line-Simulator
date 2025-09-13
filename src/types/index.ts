export interface Command {
  input: string;
  output: string;
  timestamp: Date;
}

export interface FileSystem {
  [key: string]: {
    type: 'file' | 'directory';
    content?: string;
    children?: string[];
    size?: number;
    permissions?: string;
    owner?: string;
    modified?: string;
  };
}

export interface Theme {
  name: string;
  colors: {
    bg: string;
    text: string;
    accent: string;
    success: string;
    error: string;
    warning: string;
    prompt: string;
  };
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  hint: string;
  solution: string;
  completed: boolean;
  points: number;
}