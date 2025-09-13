import { mockFileSystem } from '../data/mockFileSystem';

export const executeCommand = (
  input: string, 
  currentPath: string, 
  setCurrentPath: (path: string) => void
): string => {
  const [command, ...args] = input.split(' ');
  
  switch (command.toLowerCase()) {
    case 'ls':
      return handleLS(args, currentPath);
    case 'cd':
      return handleCD(args, currentPath, setCurrentPath);
    case 'pwd':
      return currentPath;
    case 'cat':
      return handleCAT(args, currentPath);
    case 'grep':
      return handleGREP(args, currentPath);
    case 'tail':
      return handleTAIL(args, currentPath);
    case 'top':
      return handleTOP();
    case 'ps':
      return handlePS();
    case 'clear':
      return 'CLEAR_SCREEN';
    case 'help':
      return handleHELP();
    case 'whoami':
      return 'user';
    case 'date':
      return new Date().toString();
    case 'echo':
      return args.join(' ');
    default:
      return `Command not found: ${command}. Type 'help' for available commands.`;
  }
};

const handleLS = (args: string[], currentPath: string): string => {
  const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
  const showDetails = args.includes('-l') || args.includes('-la') || args.includes('-al');
  
  const targetPath = args.find(arg => !arg.startsWith('-')) || currentPath;
  const fullPath = resolvePath(targetPath, currentPath);
  
  const directory = mockFileSystem[fullPath];
  if (!directory) {
    return `ls: cannot access '${targetPath}': No such file or directory`;
  }
  
  if (directory.type !== 'directory') {
    return `ls: ${targetPath}: Not a directory`;
  }
  
  if (!directory.children) {
    return '';
  }
  
  let files = directory.children;
  if (!showAll) {
    files = files.filter(name => !name.startsWith('.'));
  }
  
  if (showDetails) {
    return files.map(name => {
      const filePath = fullPath === '/' ? `/${name}` : `${fullPath}/${name}`;
      const file = mockFileSystem[filePath];
      const permissions = file?.permissions || '-rw-r--r--';
      const owner = file?.owner || 'user';
      const size = file?.size || 4096;
      const modified = file?.modified || '2025-01-01 12:00';
      
      return `${permissions} ${owner} ${size.toString().padStart(8)} ${modified} ${name}`;
    }).join('\n');
  }
  
  return files.join('  ');
};

const handleCD = (args: string[], currentPath: string, setCurrentPath: (path: string) => void): string => {
  if (args.length === 0) {
    setCurrentPath('/home/user');
    return '';
  }
  
  const targetPath = resolvePath(args[0], currentPath);
  const directory = mockFileSystem[targetPath];
  
  if (!directory) {
    return `cd: ${args[0]}: No such file or directory`;
  }
  
  if (directory.type !== 'directory') {
    return `cd: ${args[0]}: Not a directory`;
  }
  
  setCurrentPath(targetPath);
  return '';
};

const handleCAT = (args: string[], currentPath: string): string => {
  if (args.length === 0) {
    return 'cat: missing file operand';
  }
  
  const filePath = resolvePath(args[0], currentPath);
  const file = mockFileSystem[filePath];
  
  if (!file) {
    return `cat: ${args[0]}: No such file or directory`;
  }
  
  if (file.type !== 'file') {
    return `cat: ${args[0]}: Is a directory`;
  }
  
  return file.content || '';
};

const handleGREP = (args: string[], currentPath: string): string => {
  if (args.length < 2) {
    return 'grep: missing pattern or file';
  }
  
  const pattern = args[0];
  const recursive = args.includes('-r');
  let filePaths: string[] = [];
  
  if (recursive) {
    const targetDir = args.find(arg => !arg.startsWith('-') && arg !== pattern) || currentPath;
    const resolvedDir = resolvePath(targetDir, currentPath);
    filePaths = getAllFilesRecursive(resolvedDir);
  } else {
    filePaths = args.slice(1).filter(arg => !arg.startsWith('-')).map(path => resolvePath(path, currentPath));
  }
  
  const results: string[] = [];
  
  filePaths.forEach(filePath => {
    const file = mockFileSystem[filePath];
    if (file && file.type === 'file' && file.content) {
      const lines = file.content.split('\n');
      lines.forEach((line, index) => {
        if (line.toLowerCase().includes(pattern.toLowerCase())) {
          const displayPath = recursive ? filePath : filePath.split('/').pop();
          results.push(`${displayPath}:${index + 1}:${line}`);
        }
      });
    }
  });
  
  return results.length > 0 ? results.join('\n') : `grep: no matches found for '${pattern}'`;
};

const handleTAIL = (args: string[], currentPath: string): string => {
  let lines = 10;
  let filePath = '';
  
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '-n' && i + 1 < args.length) {
      lines = parseInt(args[i + 1]);
      i++; // Skip the next argument
    } else if (!args[i].startsWith('-')) {
      filePath = args[i];
    }
  }
  
  if (!filePath) {
    return 'tail: missing file operand';
  }
  
  const resolvedPath = resolvePath(filePath, currentPath);
  const file = mockFileSystem[resolvedPath];
  
  if (!file) {
    return `tail: ${filePath}: No such file or directory`;
  }
  
  if (file.type !== 'file') {
    return `tail: ${filePath}: Is a directory`;
  }
  
  const content = file.content || '';
  const contentLines = content.split('\n');
  
  return contentLines.slice(-lines).join('\n');
};

const handleTOP = (): string => {
  return `PID    USER     CPU%  MEM%  COMMAND
1234   root     15.2   8.4   systemd
1456   user     12.8   6.2   chrome
1789   user      8.5   4.1   terminal
2048   user      5.3   2.8   code
2156   root      3.1   1.9   networkd
2234   user      2.7   3.2   node
2345   user      1.8   2.1   firefox
2456   user      0.9   1.5   vim
2567   root      0.5   0.8   cron
2678   user      0.3   0.6   bash`;
};

const handlePS = (): string => {
  return `PID   TTY        TIME    CMD
1234  pts/0   00:00:01  bash
1456  pts/0   00:00:00  terminal
1789  pts/0   00:00:00  ps`;
};

const handleHELP = (): string => {
  return `Available Commands:
===================

Navigation:
  ls [options] [path]  - List directory contents (-l for details, -a for all)
  cd [path]           - Change directory
  pwd                 - Print working directory

File Operations:
  cat <file>          - Display file contents
  grep [options] <pattern> <file> - Search for patterns (-r for recursive)
  tail [-n lines] <file> - Display last lines of file

System:
  top                 - Display running processes
  ps                  - Show current processes
  whoami             - Show current user
  date               - Show current date and time

Terminal:
  clear              - Clear the screen
  echo <text>        - Display text
  help               - Show this help message

Try exploring the filesystem or complete the challenges!`;
};

const resolvePath = (path: string, currentPath: string): string => {
  if (path.startsWith('/')) {
    return path;
  }
  
  if (path === '.') {
    return currentPath;
  }
  
  if (path === '..') {
    const parts = currentPath.split('/').filter(Boolean);
    parts.pop();
    return parts.length === 0 ? '/' : '/' + parts.join('/');
  }
  
  return currentPath === '/' ? `/${path}` : `${currentPath}/${path}`;
};

const getAllFilesRecursive = (dirPath: string): string[] => {
  const files: string[] = [];
  const directory = mockFileSystem[dirPath];
  
  if (!directory || directory.type !== 'directory' || !directory.children) {
    return files;
  }
  
  directory.children.forEach(child => {
    const childPath = dirPath === '/' ? `/${child}` : `${dirPath}/${child}`;
    const childNode = mockFileSystem[childPath];
    
    if (childNode) {
      if (childNode.type === 'file') {
        files.push(childPath);
      } else if (childNode.type === 'directory') {
        files.push(...getAllFilesRecursive(childPath));
      }
    }
  });
  
  return files;
};