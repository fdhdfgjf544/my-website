
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
}

export enum TaskStatus {
  PENDING = 'pending',     // قيد الانتظار
  IN_PROGRESS = 'in_progress', // جاري التنفيذ
  IN_REVIEW = 'in_review', // في المراجعة (بعد تقرير الموظف)
  COMPLETED = 'completed', // مكتملة
  CANCELED = 'canceled'    // ملغية
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Added for Admin management
  role: UserRole;
  avatar?: string;
  department?: string;
  rating?: number; // Performance rating (0-5)
}

export interface Attachment {
  id: string;
  name: string;
  url: string; // Mock URL or base64
  uploadedAt: string;
}

export interface TaskReport {
  content: string;
  attachments: Attachment[];
  submittedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  assigneeId: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  deadline: string;
  attachments: Attachment[];
  report?: TaskReport;
  completedAt?: string;
  feedback?: string; // Notes from manager when returning task
}

export interface AppSettings {
  appName: string;
  brandColor: string; // Tailwind color class prefix e.g., 'blue'
  logoUrl?: string;
}

export interface Notification {
  id: string;
  recipientId: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  isRead: boolean;
  createdAt: string;
  // Navigation properties
  targetTab?: string;
  relatedEntityId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
