export interface User {
  id: string;
  email: string;
  role: 'instructor' | 'student' | 'parent';
  full_name: string;
  created_at: string;
}

export interface Student {
  id: string;
  user_id: string;
  full_name: string;
  birth_date: string;
  level: string;
  parent_id?: string;
  created_at: string;
}

export interface Competition {
  id: string;
  name: string;
  date: string;
  location: string;
  level: string;
  status: 'upcoming' | 'active' | 'completed';
  created_by: string;
  created_at: string;
}

export interface Score {
  id: string;
  competition_id: string;
  student_id: string;
  apparatus: 'vault' | 'bars' | 'beam' | 'floor';
  score: number;
  notes?: string;
  created_at: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  recipient_id?: string;
  sender_id: string;
  is_read: boolean;
  created_at: string;
}

export interface StudentForm {
  id: string;
  student_id: string;
  parent_id: string;
  personal_data: any;
  medical_data: any;
  family_data: any;
  documents: string[];
  comments?: string;
  completed: boolean;
  created_at: string;
}