import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DailyTask, User, EditorTask, VideoDeliverable } from '@/types';

interface TaskContextType {
  tasks: DailyTask[];
  editorTasks: EditorTask[];
  users: User[];
  addTask: (task: Omit<DailyTask, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<DailyTask>) => void;
  deleteTask: (id: string) => void;
  addEditorTask: (task: Omit<EditorTask, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEditorTask: (id: string, updates: Partial<EditorTask>) => void;
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getTasksByEmployee: (employeeId: string) => DailyTask[];
  getTasksByManager: (managerId: string) => DailyTask[];
  getEmployeesByManager: (managerId: string) => User[];
  getEditorTasksByManager: (managerId: string) => EditorTask[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Mock initial data
const initialUsers: User[] = [
  { id: '1', email: 'admin@company.com', name: 'Admin User', role: 'admin', createdAt: '2024-01-01' },
  { id: '2', email: 'manager@company.com', name: 'John Manager', role: 'manager', createdAt: '2024-01-01' },
  { id: '3', email: 'employee@company.com', name: 'Jane Employee', role: 'employee', managerId: '2', createdAt: '2024-01-01' },
  { id: '4', email: 'mike@company.com', name: 'Mike Developer', role: 'employee', managerId: '2', createdAt: '2024-01-15' },
  { id: '5', email: 'sarah@company.com', name: 'Sarah Designer', role: 'employee', managerId: '2', createdAt: '2024-02-01' },
  { id: '6', email: 'editor@company.com', name: 'Alex Editor', role: 'editor', managerId: '2', createdAt: '2024-01-01' },
];

const initialTasks: DailyTask[] = [
  {
    id: '1',
    employeeId: '3',
    employeeName: 'Jane Employee',
    date: '2024-12-10',
    checkInTime: '09:00',
    checkOutTime: '18:00',
    projectName: 'Project Alpha',
    workingHours: 9,
    workDone: 'Completed user authentication module and integrated with backend API',
    researchDone: 'Researched OAuth 2.0 best practices',
    employeeRemarks: 'Good progress today',
    managerRemarks: '',
    adminRemarks: '',
    status: 'pending',
    createdAt: '2024-12-10T18:00:00',
    updatedAt: '2024-12-10T18:00:00',
  },
  {
    id: '2',
    employeeId: '4',
    employeeName: 'Mike Developer',
    date: '2024-12-10',
    checkInTime: '08:30',
    checkOutTime: '17:30',
    projectName: 'Project Beta',
    workingHours: 9,
    workDone: 'Fixed critical bugs in payment processing system',
    researchDone: 'None',
    employeeRemarks: 'Need to continue bug fixing tomorrow',
    managerRemarks: 'Good work on the critical fixes',
    adminRemarks: '',
    status: 'reviewed',
    createdAt: '2024-12-10T17:30:00',
    updatedAt: '2024-12-10T19:00:00',
  },
  {
    id: '3',
    employeeId: '5',
    employeeName: 'Sarah Designer',
    date: '2024-12-09',
    checkInTime: '10:00',
    checkOutTime: '19:00',
    projectName: 'Project Alpha',
    workingHours: 9,
    workDone: 'Designed new dashboard wireframes and created component library',
    researchDone: 'Explored new design trends for 2025',
    employeeRemarks: 'Waiting for feedback on designs',
    managerRemarks: 'Excellent designs, approved!',
    adminRemarks: '',
    status: 'approved',
    createdAt: '2024-12-09T19:00:00',
    updatedAt: '2024-12-10T10:00:00',
  },
];

const initialEditorTasks: EditorTask[] = [
  {
    id: 'et1',
    editorId: '6',
    editorName: 'Alex Editor',
    submissionDate: '2024-12-10',
    videoDeliverables: [
      { id: 'v1', title: 'Product Launch Video', driveLink: 'https://drive.google.com/file/d/example1' },
      { id: 'v2', title: 'Social Media Reel', driveLink: 'https://drive.google.com/file/d/example2' },
    ],
    remarks: 'Both videos are ready for review',
    managerRemarks: '',
    adminRemarks: '',
    status: 'pending',
    createdAt: '2024-12-10T18:00:00',
    updatedAt: '2024-12-10T18:00:00',
  },
];

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<DailyTask[]>(initialTasks);
  const [editorTasks, setEditorTasks] = useState<EditorTask[]>(initialEditorTasks);
  const [users, setUsers] = useState<User[]>(initialUsers);

  const addTask = (task: Omit<DailyTask, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: DailyTask = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<DailyTask>) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const addEditorTask = (task: Omit<EditorTask, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: EditorTask = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setEditorTasks(prev => [newTask, ...prev]);
  };

  const updateEditorTask = (id: string, updates: Partial<EditorTask>) => {
    setEditorTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  };

  const addUser = (user: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setUsers(prev => [...prev, newUser]);
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(prev =>
      prev.map(user => (user.id === id ? { ...user, ...updates } : user))
    );
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const getTasksByEmployee = (employeeId: string) => {
    return tasks.filter(task => task.employeeId === employeeId);
  };

  const getTasksByManager = (managerId: string) => {
    const employeeIds = users
      .filter(u => u.role === 'employee' && u.managerId === managerId)
      .map(u => u.id);
    return tasks.filter(task => employeeIds.includes(task.employeeId));
  };

  const getEmployeesByManager = (managerId: string) => {
    return users.filter(u => (u.role === 'employee' || u.role === 'editor') && u.managerId === managerId);
  };

  const getEditorTasksByManager = (managerId: string) => {
    const editorIds = users
      .filter(u => u.role === 'editor' && u.managerId === managerId)
      .map(u => u.id);
    return editorTasks.filter(task => editorIds.includes(task.editorId));
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        editorTasks,
        users,
        addTask,
        updateTask,
        deleteTask,
        addEditorTask,
        updateEditorTask,
        addUser,
        updateUser,
        deleteUser,
        getTasksByEmployee,
        getTasksByManager,
        getEmployeesByManager,
        getEditorTasksByManager,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
