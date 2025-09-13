import { FileSystem } from '../types';

export const mockFileSystem: FileSystem = {
  '/': {
    type: 'directory',
    children: ['home', 'var', 'etc', 'usr', 'tmp'],
    permissions: 'drwxr-xr-x',
    owner: 'root',
    modified: '2025-01-01 12:00'
  },
  '/home': {
    type: 'directory',
    children: ['user', 'admin'],
    permissions: 'drwxr-xr-x',
    owner: 'root',
    modified: '2025-01-01 10:30'
  },
  '/home/user': {
    type: 'directory',
    children: ['documents', 'projects', '.bashrc', 'notes.txt'],
    permissions: 'drwxr-xr-x',
    owner: 'user',
    modified: '2025-01-01 14:22'
  },
  '/home/user/documents': {
    type: 'directory',
    children: ['readme.md', 'todo.txt', 'budget.csv'],
    permissions: 'drwxr-xr-x',
    owner: 'user',
    modified: '2025-01-01 09:15'
  },
  '/home/user/projects': {
    type: 'directory',
    children: ['webapp', 'scripts', 'config.json'],
    permissions: 'drwxr-xr-x',
    owner: 'user',
    modified: '2025-01-01 16:45'
  },
  '/home/user/.bashrc': {
    type: 'file',
    content: `# ~/.bashrc: executed by bash(1) for non-login shells

export PATH=$PATH:/usr/local/bin
export EDITOR=vim

alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'

# Custom prompt
PS1='\\u@\\h:\\w\\$ '

echo "Welcome to the Interactive Terminal!"`,
    size: 312,
    permissions: '-rw-r--r--',
    owner: 'user',
    modified: '2025-01-01 08:30'
  },
  '/home/user/notes.txt': {
    type: 'file',
    content: `Terminal Commands Cheat Sheet
===========================

Basic Navigation:
- ls: list directory contents
- cd: change directory
- pwd: print working directory

File Operations:
- cat: display file contents
- grep: search text patterns
- tail: display last lines of file

System Monitoring:
- top: display running processes
- ps: show processes

Remember to practice these commands regularly!`,
    size: 421,
    permissions: '-rw-r--r--',
    owner: 'user',
    modified: '2025-01-01 11:20'
  },
  '/home/user/documents/readme.md': {
    type: 'file',
    content: `# Project Documentation

## Overview
This directory contains important project files and documentation.

## Files
- todo.txt: Task list and project milestones
- budget.csv: Financial tracking spreadsheet

## Commands to Try
- Use 'cat' to read file contents
- Use 'grep' to search for specific text
- Use 'tail' to see recent entries`,
    size: 365,
    permissions: '-rw-r--r--',
    owner: 'user',
    modified: '2025-01-01 13:45'
  },
  '/home/user/documents/todo.txt': {
    type: 'file',
    content: `PROJECT TODO LIST
================

COMPLETED:
✓ Set up development environment
✓ Initialize git repository
✓ Create project structure

IN PROGRESS:
→ Implement user authentication
→ Design database schema

TODO:
□ Add error handling
□ Write unit tests
□ Deploy to production
□ Update documentation

NOTES:
- Remember to backup database before deployment
- Test on staging environment first
- Update version numbers in package.json`,
    size: 478,
    permissions: '-rw-r--r--',
    owner: 'user',
    modified: '2025-01-01 15:30'
  },
  '/home/user/documents/budget.csv': {
    type: 'file',
    content: `Date,Category,Description,Amount,Balance
2025-01-01,Income,Salary,5000.00,5000.00
2025-01-02,Expense,Rent,-1200.00,3800.00
2025-01-03,Expense,Groceries,-150.00,3650.00
2025-01-05,Expense,Utilities,-200.00,3450.00
2025-01-07,Income,Freelance,800.00,4250.00
2025-01-10,Expense,Software,-99.00,4151.00
2025-01-12,Expense,Coffee,-25.00,4126.00
2025-01-15,Income,Bonus,1000.00,5126.00`,
    size: 445,
    permissions: '-rw-r--r--',
    owner: 'user',
    modified: '2025-01-01 17:00'
  },
  '/var': {
    type: 'directory',
    children: ['log', 'tmp', 'cache'],
    permissions: 'drwxr-xr-x',
    owner: 'root',
    modified: '2025-01-01 06:00'
  },
  '/var/log': {
    type: 'directory',
    children: ['system.log', 'error.log', 'access.log'],
    permissions: 'drwxr-xr-x',
    owner: 'root',
    modified: '2025-01-01 18:45'
  },
  '/var/log/system.log': {
    type: 'file',
    content: `2025-01-01 08:00:01 INFO System startup completed
2025-01-01 08:00:15 INFO Network interface initialized
2025-01-01 08:01:30 INFO User authentication service started
2025-01-01 09:15:22 INFO Database connection established
2025-01-01 10:30:45 WARNING High memory usage detected (85%)
2025-01-01 11:45:10 ERROR Failed to connect to external API
2025-01-01 12:00:00 INFO Scheduled backup completed
2025-01-01 13:22:33 WARNING Disk space low on /var partition
2025-01-01 14:15:55 INFO User login: admin@localhost
2025-01-01 15:30:20 ERROR Permission denied for user 'guest'
2025-01-01 16:45:12 INFO System update available
2025-01-01 17:00:00 INFO Daily maintenance completed
2025-01-01 18:15:44 WARNING SSL certificate expires in 30 days`,
    size: 756,
    permissions: '-rw-r--r--',
    owner: 'root',
    modified: '2025-01-01 18:15'
  },
  '/var/log/error.log': {
    type: 'file',
    content: `2025-01-01 11:45:10 ERROR [API] Connection timeout to service.example.com
2025-01-01 15:30:20 ERROR [AUTH] Permission denied for user 'guest' accessing /admin
2025-01-01 16:22:15 ERROR [DB] Query execution failed: syntax error at line 42
2025-01-01 17:35:28 ERROR [NETWORK] Failed to resolve hostname: invalid.domain.com`,
    size: 312,
    permissions: '-rw-r--r--',
    owner: 'root',
    modified: '2025-01-01 17:35'
  }
};