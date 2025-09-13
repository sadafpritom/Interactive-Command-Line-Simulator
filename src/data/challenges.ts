import { Challenge } from '../types';

export const challenges: Challenge[] = [
  {
    id: 'find-errors',
    title: 'Error Hunter',
    description: 'Find all ERROR entries in the system log file',
    hint: 'Use grep to search for "ERROR" in /var/log/system.log',
    solution: 'grep ERROR /var/log/system.log',
    completed: false,
    points: 100
  },
  {
    id: 'check-permissions',
    title: 'Permission Inspector',
    description: 'List all files in /home/user with detailed permissions',
    hint: 'Use ls with the -la flag to show detailed file information',
    solution: 'ls -la /home/user',
    completed: false,
    points: 75
  },
  {
    id: 'tail-logs',
    title: 'Recent Activity',
    description: 'Show the last 5 lines of the error log',
    hint: 'Use tail with the -n flag to limit the number of lines',
    solution: 'tail -n 5 /var/log/error.log',
    completed: false,
    points: 50
  },
  {
    id: 'find-todo',
    title: 'Task Tracker',
    description: 'Find all TODO items in the user documents',
    hint: 'Use grep to search for "TODO" in files under /home/user/documents/',
    solution: 'grep -r TODO /home/user/documents/',
    completed: false,
    points: 125
  },
  {
    id: 'system-info',
    title: 'System Monitor',
    description: 'Check current system processes',
    hint: 'Use the top command to see running processes',
    solution: 'top',
    completed: false,
    points: 60
  }
];