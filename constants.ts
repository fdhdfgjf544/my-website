
import { User, UserRole, Task, TaskStatus, AppSettings } from './types';

export const INITIAL_SETTINGS: AppSettings = {
  appName: 'منصة إنجاز',
  brandColor: 'blue',
};

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'أحمد المدير',
    email: 'admin@company.com',
    password: '123',
    role: UserRole.ADMIN,
    avatar: 'https://picsum.photos/200',
    department: 'الإدارة العليا'
  },
  {
    id: 'u2',
    name: 'سارة المشرفة',
    email: 'manager@company.com',
    password: '123',
    role: UserRole.MANAGER,
    avatar: 'https://picsum.photos/201',
    department: 'التطوير',
    rating: 4.5
  },
  {
    id: 'u3',
    name: 'خالد الموظف',
    email: 'khaled@company.com',
    password: '123',
    role: UserRole.EMPLOYEE,
    avatar: 'https://picsum.photos/202',
    department: 'التطوير',
    rating: 3.8
  },
  {
    id: 'u4',
    name: 'منى المصممة',
    email: 'mona@company.com',
    password: '123',
    role: UserRole.EMPLOYEE,
    avatar: 'https://picsum.photos/203',
    department: 'التصميم',
    rating: 4.9
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'تصميم واجهة المستخدم الجديدة',
    description: 'يجب تصميم الصفحات الرئيسية للوحة التحكم باستخدام Figma.',
    creatorId: 'u2',
    assigneeId: 'u4',
    status: TaskStatus.IN_PROGRESS,
    priority: 'high',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    attachments: []
  },
  {
    id: 't2',
    title: 'تطوير قاعدة البيانات',
    description: 'بناء الجداول والعلاقات لقاعدة بيانات الموظفين.',
    creatorId: 'u1',
    assigneeId: 'u3',
    status: TaskStatus.IN_PROGRESS,
    priority: 'medium',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    attachments: []
  },
  {
    id: 't3',
    title: 'إعداد التقرير الشهري',
    description: 'تجميع بيانات المبيعات وإرسالها للإدارة.',
    creatorId: 'u2',
    assigneeId: 'u3',
    status: TaskStatus.COMPLETED,
    priority: 'low',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    deadline: new Date(Date.now() - 86400000 * 2).toISOString(),
    completedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    attachments: [],
    report: {
      content: 'تم الانتهاء من التقرير وإرفاقه.',
      attachments: [],
      submittedAt: new Date(Date.now() - 86400000 * 3).toISOString()
    }
  },
  {
    id: 't4',
    title: 'مراجعة الكود البرمجي',
    description: 'مراجعة كود الواجهة الأمامية قبل الدمج.',
    creatorId: 'u1',
    assigneeId: 'u3',
    status: TaskStatus.IN_REVIEW,
    priority: 'high',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    deadline: new Date(Date.now() + 86400000 * 1).toISOString(),
    attachments: [],
    report: {
      content: 'تمت المراجعة وجاهز للاعتماد.',
      attachments: [],
      submittedAt: new Date().toISOString()
    }
  }
];
