export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  message?: string;
}
