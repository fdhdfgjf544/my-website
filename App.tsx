
import React, { useState, useEffect } from 'react';
import { User, Task, AppSettings, UserRole, TaskStatus, Attachment, Notification } from './types';
import { MOCK_USERS, MOCK_TASKS, INITIAL_SETTINGS } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TaskManager from './components/TaskManager';
import AdminPanel from './components/AdminPanel';
import PerformanceAnalytics from './components/PerformanceAnalytics';
import NotificationPanel from './components/NotificationPanel';
import ChatAssistant from './components/ChatAssistant';
import { Lock } from 'lucide-react';

// Simple Login Component
const LoginScreen = ({ users, onLogin }: { users: User[], onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState('admin@company.com');
  const [password, setPassword] = useState('123');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.email === email);
    
    if (user && user.password === password) {
      onLogin(user);
    } else {
      alert('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="text-blue-600" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">تسجيل الدخول</h1>
          <p className="text-gray-500 mt-2">مرحباً بك في منصة إنجاز</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/30">
            دخول
          </button>
        </form>
        <div className="mt-6 pt-6 border-t border-gray-100 text-center text-sm text-gray-500">
          <p>للتجربة (كلمة المرور 123):</p>
          <div className="flex justify-center gap-2 mt-2 text-xs">
            <button onClick={() => setEmail('admin@company.com')} className="text-blue-600 hover:underline">أدمن</button>
            <span>|</span>
            <button onClick={() => setEmail('manager@company.com')} className="text-blue-600 hover:underline">مدير</button>
            <span>|</span>
            <button onClick={() => setEmail('khaled@company.com')} className="text-blue-600 hover:underline">موظف</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper to convert file to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

const App: React.FC = () => {
  // State initialization from localStorage or defaults
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : MOCK_TASKS;
  });
  
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // Notification State
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : [];
  });
  const [showNotifications, setShowNotifications] = useState(false);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // State to handle deep linking to a task from notification
  const [highlightedTaskId, setHighlightedTaskId] = useState<string | null>(null);

  // Persistence Effects
  useEffect(() => {
    if (currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser));
    else localStorage.removeItem('currentUser');
  }, [currentUser]);

  useEffect(() => localStorage.setItem('tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('users', JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem('settings', JSON.stringify(settings)), [settings]);
  useEffect(() => localStorage.setItem('notifications', JSON.stringify(notifications)), [notifications]);

  // Actions
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  // Notification Logic
  const sendNotification = (
      recipientIds: string | string[], 
      message: string, 
      type: 'info' | 'success' | 'warning' | 'alert' = 'info',
      relatedEntityId?: string,
      targetTab?: string
    ) => {
    const ids = Array.isArray(recipientIds) ? recipientIds : [recipientIds];
    const newNotifs: Notification[] = ids.map(id => ({
        id: `n${Date.now()}_${Math.random()}`,
        recipientId: id,
        message,
        type,
        isRead: false,
        createdAt: new Date().toISOString(),
        relatedEntityId,
        targetTab
    }));
    setNotifications(prev => [...newNotifs, ...prev]);
  };

  const getAdminIds = () => users.filter(u => u.role === UserRole.ADMIN).map(u => u.id);

  // Handle Notification Click
  const handleNotificationClick = (notification: Notification) => {
    // 1. Mark as read
    markNotificationRead(notification.id);
    
    // 2. Navigate if target exists
    if (notification.targetTab) {
        setActiveTab(notification.targetTab);
    }

    // 3. Open Task Modal if it is a task notification
    if (notification.targetTab === 'tasks' && notification.relatedEntityId) {
        setHighlightedTaskId(notification.relatedEntityId);
        // Clear it after a delay so it can be re-triggered if needed
        setTimeout(() => setHighlightedTaskId(null), 1000); 
    }

    // 4. Close panel
    setShowNotifications(false);
  };
  
  // Handle Dashboard Task Click
  const handleTaskClickFromDashboard = (taskId: string) => {
    setHighlightedTaskId(taskId);
    setActiveTab('tasks');
    setTimeout(() => setHighlightedTaskId(null), 1000); 
  };

  // Helper to mock file upload
  const mockUpload = (files: File[]): Attachment[] => {
    return files.map((f, i) => ({
        id: `f_${Date.now()}_${i}`,
        name: f.name,
        // Mock URL using createObjectURL for demo session, fallback to hash for persistence safety
        url: URL.createObjectURL(f), 
        uploadedAt: new Date().toISOString()
    }));
  };

  const addTask = (newTaskData: Omit<Task, 'id' | 'createdAt' | 'status'>, attachments: File[]) => {
    const newTask: Task = {
      ...newTaskData,
      id: `t${Date.now()}`,
      status: TaskStatus.IN_PROGRESS, // NEW TASKS ARE NOW IN_PROGRESS AUTOMATICALLY
      createdAt: new Date().toISOString(),
      attachments: mockUpload(attachments)
    };
    setTasks(prev => [newTask, ...prev]);

    // Notify Assignee
    sendNotification(newTask.assigneeId, `تم إسناد مهمة جديدة لك: ${newTask.title}`, 'alert', newTask.id, 'tasks');
    // Notify Admins
    if (currentUser) {
        sendNotification(getAdminIds(), `قام ${currentUser.name} بإضافة مهمة جديدة: ${newTask.title}`, 'info', newTask.id, 'tasks');
    }
  };

  const editTask = (taskId: string, updatedData: Partial<Task>, newAttachments: File[]) => {
    const newFiles = mockUpload(newAttachments);
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        // Notify Assignee if critical changes (deadline/priority)
        if (updatedData.priority || updatedData.deadline) {
            sendNotification(t.assigneeId, `تم تحديث تفاصيل المهمة: ${t.title}`, 'warning', t.id, 'tasks');
        }
        return {
          ...t,
          ...updatedData,
          attachments: [...t.attachments, ...newFiles]
        };
      }
      return t;
    }));
    // Notify Admins
    const task = tasks.find(t => t.id === taskId);
    if(task && currentUser) {
        sendNotification(getAdminIds(), `قام ${currentUser.name} بتعديل المهمة: ${task.title}`, 'info', task.id, 'tasks');
    }
  };

  const deleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.filter(t => t.id !== taskId));
    
    // Notify Admins
    if (task && currentUser) {
        sendNotification(getAdminIds(), `تم حذف المهمة: ${task.title} بواسطة ${currentUser.name}`, 'alert');
    }
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus, feedback?: string) => {
    setTasks(prev => prev.map(t => {
        if (t.id === taskId) {
            let newFeedback = t.feedback;
            if (feedback) {
                const timestamp = new Date().toLocaleString('ar-EG');
                const actionType = status === TaskStatus.COMPLETED ? '✅ تم الاعتماد' : 'ℹ️ تحديث الحالة';
                const newEntry = `[${timestamp} - ${actionType}]\n${feedback}`;
                newFeedback = t.feedback ? `${newEntry}\n────────────────────\n${t.feedback}` : newEntry;
            }

            // Notifications
            if (status === TaskStatus.COMPLETED) {
                sendNotification(t.assigneeId, `تهانينا! تم اعتماد واكتمال المهمة: ${t.title}`, 'success', t.id, 'tasks');
                sendNotification(getAdminIds(), `تم اعتماد المهمة: ${t.title} للموظف`, 'success', t.id, 'tasks');
            }

            return {
                ...t,
                status,
                completedAt: status === TaskStatus.COMPLETED ? new Date().toISOString() : undefined,
                feedback: newFeedback
            };
        }
        return t;
    }));
  };

  const submitReport = (taskId: string, content: string, attachments: File[]) => {
    const task = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.map(t => {
        if (t.id === taskId) {
            return {
                ...t,
                status: TaskStatus.IN_REVIEW,
                report: {
                    content,
                    submittedAt: new Date().toISOString(),
                    attachments: mockUpload(attachments)
                }
            };
        }
        return t;
    }));

    // Notify Manager (Creator) and Admins
    if (task) {
        const assigneeName = users.find(u => u.id === task.assigneeId)?.name || 'الموظف';
        // Notify Creator
        sendNotification(task.creatorId, `قام ${assigneeName} بتسليم المهمة: ${task.title} للمراجعة`, 'info', task.id, 'tasks');
        // Notify Admins
        sendNotification(getAdminIds(), `قام ${assigneeName} بتسليم المهمة: ${task.title} للمراجعة`, 'info', task.id, 'tasks');
    }
  };

  const returnTask = (taskId: string, feedback: string, newDeadline: string) => {
    const task = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.map(t => {
        if (t.id === taskId) {
            const timestamp = new Date().toLocaleString('ar-EG');
            const newEntry = `[${timestamp} - ⚠️ طلب تعديلات]\n${feedback}`;
            const combinedFeedback = t.feedback ? `${newEntry}\n────────────────────\n${t.feedback}` : newEntry;

            return {
                ...t,
                status: TaskStatus.IN_PROGRESS, // BACK TO IN PROGRESS
                feedback: combinedFeedback,
                deadline: newDeadline ? new Date(newDeadline).toISOString() : t.deadline
            };
        }
        return t;
    }));

    if (task) {
        sendNotification(task.assigneeId, `تم إعادة المهمة: ${task.title} لوجود تعديلات.`, 'alert', task.id, 'tasks');
    }
  };

  const extendDeadline = (taskId: string, newDate: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, deadline: new Date(newDate).toISOString() } : t));
  };

  const addUser = async (userData: Omit<User, 'id' | 'rating'>, avatarFile?: File) => {
    let avatarUrl = userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=random`;
    
    if (avatarFile) {
        try {
            avatarUrl = await fileToBase64(avatarFile);
        } catch (e) {
            console.error("Error reading file", e);
        }
    }

    const newUser: User = { ...userData, id: `u${Date.now()}`, avatar: avatarUrl };
    setUsers(prev => [...prev, newUser]);
    
    // Notify Admins
    if (currentUser) {
        sendNotification(getAdminIds(), `تم إضافة مستخدم جديد: ${newUser.name} (${newUser.role}) بواسطة ${currentUser.name}`, 'info', undefined, 'users');
    }
  };

  const updateUser = async (updatedUser: User, avatarFile?: File) => {
    let avatarUrl = updatedUser.avatar;
    if (avatarFile) {
        try {
            avatarUrl = await fileToBase64(avatarFile);
        } catch (e) { console.error(e); }
    }
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? { ...updatedUser, avatar: avatarUrl } : u));
    sendNotification(getAdminIds(), `تم تحديث بيانات المستخدم: ${updatedUser.name}`, 'info', undefined, 'users');
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const exportData = () => {
    const data = { tasks, users, settings };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `injaz_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };
  
  const clearAllNotifications = () => {
      if (currentUser) {
          setNotifications(prev => prev.filter(n => n.recipientId !== currentUser.id));
      }
  };

  if (!currentUser) {
    return <LoginScreen users={users} onLogin={handleLogin} />;
  }
  
  const myNotifications = notifications
    .filter(n => n.recipientId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
  const unreadCount = myNotifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar 
        currentUser={currentUser} 
        settings={settings}
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        unreadNotifications={unreadCount}
        onToggleNotifications={() => setShowNotifications(!showNotifications)}
      />

      {/* Mobile Toggle Overlay */}
      {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
      )}
      
      {/* Notification Panel Overlay */}
      {showNotifications && (
        <>
            <div className="fixed inset-0 z-40 bg-transparent" onClick={() => setShowNotifications(false)}></div>
            <NotificationPanel 
                notifications={myNotifications}
                onMarkRead={markNotificationRead}
                onDelete={deleteNotification}
                onClose={() => setShowNotifications(false)}
                onClearAll={clearAllNotifications}
                onNotificationClick={handleNotificationClick}
            />
        </>
      )}

      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        {/* Top Header Mobile */}
        <div className="md:hidden bg-white p-4 flex justify-between items-center shadow-sm">
            <h1 className="font-bold text-gray-800">{settings.appName}</h1>
            <div className="flex gap-4 items-center">
                 <button className="relative" onClick={() => setShowNotifications(!showNotifications)}>
                    <Lock size={24} className="opacity-0" /> {/* Spacer */}
                    <div className="absolute top-0 right-0">
                         {/* Mobile Bell could go here, but Sidebar covers it */}
                    </div>
                 </button>
                 <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                 </button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <Dashboard 
                tasks={tasks} 
                users={users} 
                currentUser={currentUser} 
                onTaskClick={handleTaskClickFromDashboard}
              />
            )}
            
            {activeTab === 'tasks' && (
              <TaskManager 
                tasks={tasks} 
                users={users} 
                currentUser={currentUser}
                highlightedTaskId={highlightedTaskId}
                onAddTask={addTask}
                onEditTask={editTask}
                onDeleteTask={deleteTask}
                onUpdateTaskStatus={updateTaskStatus}
                onSubmitReport={submitReport}
                onExtendDeadline={extendDeadline}
                onReturnTask={returnTask}
              />
            )}

            {activeTab === 'chat' && (
                <ChatAssistant currentUser={currentUser} />
            )}
            
            {activeTab === 'users' && currentUser.role !== UserRole.EMPLOYEE && (
              <PerformanceAnalytics users={users} tasks={tasks} />
            )}

            {activeTab === 'settings' && (currentUser.role === UserRole.ADMIN || currentUser.role === UserRole.MANAGER) && (
              <AdminPanel 
                currentUser={currentUser}
                users={users} 
                settings={settings} 
                onUpdateSettings={setSettings} 
                onAddUser={addUser} 
                onUpdateUser={updateUser}
                onDeleteUser={deleteUser}
                onExportData={exportData}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
